using LexiGo.DataAccess.Entities.Base;

namespace LexiGo.DataAccess.Entities;

public class User : BaseEntity
{
    public string Email { get; set; } = null!;
    public string PasswordHash { get; set; } = null!;
    public string? Role { get; set; }

    // Navigation
    public virtual UserProfile? Profile { get; set; }
    public virtual UserStats? Stats { get; set; }
    public virtual ICollection<UserCourse> EnrolledCourses { get; set; } = new List<UserCourse>();
    public virtual ICollection<UserVocabulary> LearnedVocabularies { get; set; } = new List<UserVocabulary>();
}

public class UserProfile : BaseEntity
{
    public Guid UserId { get; set; }
    public string? FullName { get; set; }
    public string? AvatarUrl { get; set; }
    
    // Navigation
    public virtual User User { get; set; } = null!;
}

public class UserStats : BaseEntity
{
    public Guid UserId { get; set; }
    public string? Level { get; set; } // A1, B1...
    public int XP { get; set; }
    public int Coin { get; set; }
    public int Streak { get; set; }

    // Navigation
    public virtual User User { get; set; } = null!;
}

public class UserCourse : BaseEntity
{
    public Guid UserId { get; set; }
    public Guid CourseId { get; set; }
    public DateTime EnrolledAt { get; set; }
    public string Status { get; set; } = "active"; // active, completed
    public int ProgressPercentage { get; set; }

    // Navigation
    public virtual User User { get; set; } = null!;
    public virtual Course Course { get; set; } = null!;
}
