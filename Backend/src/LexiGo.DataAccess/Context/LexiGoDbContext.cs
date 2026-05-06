using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Entities;
using LexiGo.DataAccess.Entities.Base;

namespace LexiGo.DataAccess.Context;

public class LexiGoDbContext : DbContext
{
    public LexiGoDbContext(DbContextOptions<LexiGoDbContext> options) : base(options) { }

    // Users & Stats
    public DbSet<User> Users { get; set; } = null!;
    public DbSet<UserProfile> UserProfiles { get; set; } = null!;
    public DbSet<UserStats> UserStats { get; set; } = null!;
    public DbSet<UserCourse> UserCourses { get; set; } = null!;

    // Learning Content
    public DbSet<Course> Courses { get; set; } = null!;
    public DbSet<Unit> Units { get; set; } = null!;
    public DbSet<Lesson> Lessons { get; set; } = null!;
    public DbSet<LessonVocabulary> LessonVocabularies { get; set; } = null!;
    public DbSet<LessonGrammar> LessonGrammars { get; set; } = null!;

    // Knowledge Bank
    public DbSet<Vocabulary> Vocabularies { get; set; } = null!;
    public DbSet<Grammar> Grammars { get; set; } = null!;
    public DbSet<UserVocabulary> UserVocabularies { get; set; } = null!;

    // Gamification
    public DbSet<UserEvent> UserEvents { get; set; } = null!;
    public DbSet<Achievement> Achievements { get; set; } = null!;
    public DbSet<UserAchievement> UserAchievements { get; set; } = null!;

    // Progress
    public DbSet<UserProgress> UserProgress { get; set; } = null!;

    // Business
    public DbSet<Subscription> Subscriptions { get; set; } = null!;
    public DbSet<Payment> Payments { get; set; } = null!;

    // AI
    public DbSet<ChatSession> ChatSessions { get; set; } = null!;
    public DbSet<ChatMessage> ChatMessages { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Global Query Filter cho Soft Delete
        modelBuilder.Entity<User>().HasQueryFilter(u => u.DeletedAt == null);
        // ... (lặp lại cho các entity khác nếu cần)

        // Indexing & Constraints
        modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique();
        
        // Cấu hình Quan hệ 1-1 cho UserStats
        modelBuilder.Entity<User>()
            .HasOne(u => u.Stats)
            .WithOne(s => s.User)
            .HasForeignKey<UserStats>(s => s.UserId);

        // Cấu hình N-N cho Lesson-Vocab qua LessonVocabulary
        modelBuilder.Entity<LessonVocabulary>()
            .HasKey(lv => new { lv.LessonId, lv.VocabularyId });

        // Cấu hình N-N cho Lesson-Grammar qua LessonGrammar
        modelBuilder.Entity<LessonGrammar>()
            .HasKey(lg => new { lg.LessonId, lg.GrammarId });

        // Cấu hình N-N cho User-Course qua UserCourse
        modelBuilder.Entity<UserCourse>()
            .HasKey(uc => new { uc.UserId, uc.CourseId });

        // JSONB configurations
        modelBuilder.Entity<Lesson>().Property(l => l.Content).HasColumnType("jsonb");
        modelBuilder.Entity<Grammar>().Property(g => g.Examples).HasColumnType("jsonb");
    }

    public override Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        var entries = ChangeTracker
            .Entries()
            .Where(e => e.Entity is BaseEntity && (e.State == EntityState.Added || e.State == EntityState.Modified));

        foreach (var entityEntry in entries)
        {
            ((BaseEntity)entityEntry.Entity).UpdatedAt = DateTime.UtcNow;

            if (entityEntry.State == EntityState.Added)
            {
                ((BaseEntity)entityEntry.Entity).CreatedAt = DateTime.UtcNow;
            }
        }

        return base.SaveChangesAsync(cancellationToken);
    }
}
