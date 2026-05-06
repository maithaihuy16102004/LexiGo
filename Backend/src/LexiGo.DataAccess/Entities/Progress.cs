using LexiGo.DataAccess.Entities.Base;

namespace LexiGo.DataAccess.Entities;

public class UserProgress : BaseEntity
{
    public Guid UserId { get; set; }
    public Guid LessonId { get; set; }
    public string Status { get; set; } = "in_progress"; // in_progress, completed
    public int Score { get; set; }

    // Navigation
    public virtual User User { get; set; } = null!;
    public virtual Lesson Lesson { get; set; } = null!;
}
