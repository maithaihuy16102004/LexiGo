using LexiGo.DataAccess.Entities.Base;

namespace LexiGo.DataAccess.Entities;

public class Vocabulary : BaseEntity
{
    public string Word { get; set; } = null!;
    public string Meaning { get; set; } = null!;
    public string? Example { get; set; }
    public string? AudioUrl { get; set; }
    public string? ImageUrl { get; set; }
    public string? Level { get; set; }

    public virtual ICollection<LessonVocabulary> InLessons { get; set; } = new List<LessonVocabulary>();
}

public class Grammar : BaseEntity
{
    public string Title { get; set; } = null!;
    public string Explanation { get; set; } = null!;
    public string? Examples { get; set; } // JSONB

    public virtual ICollection<LessonGrammar> InLessons { get; set; } = new List<LessonGrammar>();
}

public class UserVocabulary : BaseEntity
{
    public Guid UserId { get; set; }
    public Guid VocabularyId { get; set; }
    public int MasteryLevel { get; set; } // 0-100
    public DateTime NextReviewDate { get; set; }

    public virtual User User { get; set; } = null!;
    public virtual Vocabulary Vocabulary { get; set; } = null!;
}
