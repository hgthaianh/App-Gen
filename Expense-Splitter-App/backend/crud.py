from sqlalchemy.orm import Session
import models, schemas

def get_user(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.id == user_id).first()

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.User).offset(skip).limit(limit).all()

def create_user(db: Session, user: schemas.UserCreate):
    db_user = models.User(**user.model_dump())
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_group(db: Session, group_id: int):
    return db.query(models.Group).filter(models.Group.id == group_id).first()

def get_groups(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Group).offset(skip).limit(limit).all()

def create_group(db: Session, group: schemas.GroupCreate):
    db_group = models.Group(**group.model_dump())
    db.add(db_group)
    db.commit()
    db.refresh(db_group)
    return db_group

def get_expenses_by_group(db: Session, group_id: int):
    return db.query(models.Expense).filter(models.Expense.group_id == group_id).all()

def create_expense(db: Session, expense: schemas.ExpenseCreate):
    db_expense = models.Expense(
        description=expense.description,
        amount=expense.amount,
        group_id=expense.group_id,
        payer_id=expense.payer_id
    )
    db.add(db_expense)
    db.commit()
    db.refresh(db_expense)
    
    for participant in expense.participants:
        db_participant = models.ExpenseParticipant(
            expense_id=db_expense.id,
            user_id=participant.user_id,
            amount_owed=participant.amount_owed
        )
        db.add(db_participant)
    db.commit()
    db.refresh(db_expense)
    return db_expense

def calculate_settlements(db: Session, group_id: int):
    expenses = get_expenses_by_group(db, group_id)
    
    # Calculate net balances
    # balances[user_id] = net amount (positive = gets back, negative = owes)
    balances = {}
    
    for expense in expenses:
        # Payer paid the total amount
        balances[expense.payer_id] = balances.get(expense.payer_id, 0) + expense.amount
        
        # Participants owe their share
        for p in expense.participants:
            balances[p.user_id] = balances.get(p.user_id, 0) - p.amount_owed

    # Separate into debtors and creditors
    debtors = []   # tuple (amount_owed, user_id)
    creditors = [] # tuple (amount_to_receive, user_id)
    
    for user_id, balance in balances.items():
        if balance < -0.01:
            debtors.append((-balance, user_id))
        elif balance > 0.01:
            creditors.append((balance, user_id))
            
    debtors.sort(reverse=True) # Descending amount
    creditors.sort(reverse=True)
    
    settlements = []
    
    i, j = 0, 0
    while i < len(debtors) and j < len(creditors):
        debt_amt, debtor_id = debtors[i]
        cred_amt, creditor_id = creditors[j]
        
        settle_amt = min(debt_amt, cred_amt)
        
        debtor_user = get_user(db, debtor_id)
        creditor_user = get_user(db, creditor_id)
        
        settlements.append(schemas.Settlement(
            from_user_id=debtor_id,
            from_user_name=debtor_user.name if debtor_user else f"User {debtor_id}",
            to_user_id=creditor_id,
            to_user_name=creditor_user.name if creditor_user else f"User {creditor_id}",
            amount=round(settle_amt, 2)
        ))
        
        debtors[i] = (debt_amt - settle_amt, debtor_id)
        creditors[j] = (cred_amt - settle_amt, creditor_id)
        
        if debtors[i][0] < 0.01:
            i += 1
        if creditors[j][0] < 0.01:
            j += 1
            
    return settlements
