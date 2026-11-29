-- Plain names for the bank-transfer records connection that onboarding creates. Only rows still carrying the old default name change.
UPDATE "ProviderConnection" SET "name" = 'Bank transfers' WHERE "name" = 'Local settlement evidence connection';
UPDATE "IntegrationProvider" SET "name" = 'Bank transfer records' WHERE "name" = 'Local settlement evidence import';
