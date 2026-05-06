using LexiGo.DataAccess.Entities.Base;

namespace LexiGo.DataAccess.Entities;

public class ChatSession : BaseEntity
{
    public Guid UserId { get; set; }
    
    // Navigation
    public virtual User User { get; set; } = null!;
    public virtual ICollection<ChatMessage> Messages { get; set; } = new List<ChatMessage>();
}

public class ChatMessage : BaseEntity
{
    public Guid SessionId { get; set; }
    public string Role { get; set; } = null!; // user, assistant
    public string Content { get; set; } = null!;

    // Navigation
    public virtual ChatSession Session { get; set; } = null!;
}
