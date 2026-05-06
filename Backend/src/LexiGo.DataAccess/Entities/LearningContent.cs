using LexiGo.DataAccess.Entities.Base;

namespace LexiGo.DataAccess.Entities;

public class Course : BaseEntity
{
    public string Title { get; set; } = null!;
    public string? Level { get; set; }
    
    // Navigation
    public virtual ICollection<Unit> Units { get; set; } = new List<Unit>();
    public virtual ICollection<UserCourse> EnrolledUsers { get; set; } = new List<UserCourse>();
}

public class Unit : BaseEntity
{
    public Guid CourseId { get; set; }
    public string Title { get; set; } = null!;
    public int OrderIndex { get; set; }

    // Navigation
    public virtual Course Course { get; set; } = null!;
    public virtual ICollection<Lesson> Lessons { get; set; } = new List<Lesson>();
}

public class Lesson : BaseEntity
{
    public Guid UnitId { get; set; }
    public string Title { get; set; } = null!;
    public string Type { get; set; } = null!; // vocab, grammar, speaking
    public string? Content { get; set; } // JSONB

    // Navigation
    public virtual Unit Unit { get; set; } = null!;
    public virtual ICollection<LessonVocabulary> Vocabularies { get; set; } = new List<LessonVocabulary>();
    public virtual ICollection<LessonGrammar> Grammars { get; set; } = new List<LessonGrammar>();
}

public class LessonVocabulary : BaseEntity
{
    public Guid LessonId { get; set; }
    public Guid VocabularyId { get; set; }

    public virtual Lesson Lesson { get; set; } = null!;
    public virtual Vocabulary Vocabulary { get; set; } = null!;
}

public class LessonGrammar : BaseEntity
{
    public Guid LessonId { get; set; }
    public Guid GrammarId { get; set; }

    public virtual Lesson Lesson { get; set; } = null!;
    public virtual Grammar Grammar { get; set; } = null!;
}
