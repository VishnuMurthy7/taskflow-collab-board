# Data model (ERD)
```mermaid
erDiagram
 USER ||--o{ BOARD : owns_or_joins
 BOARD ||--o{ COLUMN : contains
 BOARD ||--o{ TASK : groups
 COLUMN ||--o{ TASK : contains
 USER ||--o{ TASK : creates
 USER { ObjectId _id string name string email string passwordHash }
 BOARD { ObjectId _id string title ObjectId owner ObjectId[] members }
 COLUMN { ObjectId _id string title ObjectId board number order }
 TASK { ObjectId _id string title string description string[] labels ObjectId column ObjectId board number order ObjectId createdBy }
```
