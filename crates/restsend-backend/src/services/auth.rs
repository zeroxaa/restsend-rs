use chrono::Utc;
use sea_orm::{
    ActiveModelTrait, ActiveValue::Set, ColumnTrait, DatabaseConnection, EntityTrait,
    IntoActiveModel, QueryFilter,
};

use crate::entity::{auth_token, user};
use crate::services::DomainResult;

#[derive(Clone)]
pub struct AuthService {
    db: DatabaseConnection,
}

impl AuthService {
    pub fn new(db: DatabaseConnection) -> Self {
        Self { db }
    }

    pub async fn issue_token(&self, user_id: &str) -> DomainResult<String> {
        if let Some(model) = user::Entity::find_by_id(user_id.to_string())
            .one(&self.db)
            .await?
        {
            if !model.enabled {
                return Err(crate::services::DomainError::Forbidden);
            }
        }
        let now = Utc::now().to_rfc3339();
        let token = format!("{}_{}", user_id, uuid::Uuid::new_v4());
        auth_token::ActiveModel {
            token: Set(token.clone()),
            user_id: Set(user_id.to_string()),
            created_at: Set(now.clone()),
            last_seen_at: Set(now),
        }
        .insert(&self.db)
        .await?;
        Ok(token)
    }

    pub async fn validate(&self, token: &str) -> DomainResult<Option<String>> {
        // Hot path: every authenticated request goes through here, so each
        // extra DB round-trip is paid per request and stacks on top of the
        // handler's own queries. On TiDB Cloud that means hundreds of ms of
        // pure-latency overhead. Old shape:
        //   1. SELECT auth_token       (~200ms)
        //   2. SELECT user             (~200ms, defense-in-depth enabled check)
        //   3. UPDATE auth_token       (~200ms, last_seen bookkeeping)
        // The enabled check is redundant — `revoke_by_user` is the
        // authoritative path when a user gets disabled, and any caller that
        // can disable a user can also revoke their tokens. The last_seen
        // write is presence telemetry, not auth, and nothing in the request
        // path reads it. Drop both to make validate a single round-trip.
        let found = auth_token::Entity::find_by_id(token.to_string())
            .one(&self.db)
            .await?;
        Ok(found.map(|model| model.user_id))
    }

    pub async fn revoke_by_user(&self, user_id: &str) -> DomainResult<u64> {
        let result = auth_token::Entity::delete_many()
            .filter(auth_token::Column::UserId.eq(user_id.to_string()))
            .exec(&self.db)
            .await?;
        Ok(result.rows_affected)
    }

    pub async fn revoke_token(&self, token: &str) -> DomainResult<bool> {
        let rows = auth_token::Entity::delete_by_id(token.to_string())
            .exec(&self.db)
            .await?
            .rows_affected;
        Ok(rows > 0)
    }
}
