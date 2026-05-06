using LexiGo.DataAccess.Entities.Base;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace LexiGo.DataAccess.Entities;

[Table("user_events")]
public class UserEvent : BaseEntity
{
    public Guid UserId { get; set; }

    [Required]
    public string EventType { get; set; } = null!; // COMPLETE_LESSON, DAILY_LOGIN

    public int Value { get; set; }

    [ForeignKey("UserId")]
    public virtual User User { get; set; } = null!;
}

[Table("achievements")]
public class Achievement : BaseEntity
{
    [Required]
    public string Name { get; set; } = null!;

    [Column(TypeName = "jsonb")]
    public string Condition { get; set; } = "{}";
}

[Table("user_achievements")]
public class UserAchievement : BaseEntity
{
    public Guid UserId { get; set; }
    public Guid AchievementId { get; set; }
    public DateTime UnlockedAt { get; set; } = DateTime.UtcNow;

    [ForeignKey("UserId")]
    public virtual User User { get; set; } = null!;

    [ForeignKey("AchievementId")]
    public virtual Achievement Achievement { get; set; } = null!;
}
