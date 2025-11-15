const ChatCard = ({ user, onSelect, selected }) => {
    
    return (
        <div>
            <button
                key={user.id}
                className={`list-group-item list-group-item-action ${selected === user.id ? 'active' : ''}`}
                onClick={() => onSelect(user)}
            >
                <img
                    src={`https://i.pravatar.cc/40?u=${user.id}`}
                    alt="avatar"
                    className="rounded-circle me-2"
                />
                {user.name}
            </button>
        </div>
    )

}

export default ChatCard;