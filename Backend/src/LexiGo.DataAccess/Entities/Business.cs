using LexiGo.DataAccess.Entities.Base;

namespace LexiGo.DataAccess.Entities;

public class Subscription : BaseEntity
{
    public Guid UserId { get; set; }
    public string Plan { get; set; } = "free"; // free, premium, vip
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public string Status { get; set; } = "active"; // active, expired, cancelled

    // Navigation
    public virtual User User { get; set; } = null!;
    public virtual ICollection<Payment> Payments { get; set; } = new List<Payment>();
}

public class Payment : BaseEntity
{
    public Guid UserId { get; set; }
    public Guid? SubscriptionId { get; set; } // Link to subscription
    public decimal Amount { get; set; }
    public string Status { get; set; } = "pending"; // pending, completed, failed
    public string? TransactionId { get; set; }

    // Navigation
    public virtual User User { get; set; } = null!;
    public virtual Subscription? Subscription { get; set; }
}
