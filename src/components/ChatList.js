import React from 'react';
import ChatCard from './ChatCard';

const ChatList = ({ users, onSelect, selected }) => {
    console.log(users);
    return (
        <div className="list-group">
            {Object.values(users).map(user => (
                <ChatCard key={user.id} user={user} selected={selected} onSelect={onSelect} />
            ))}
        </div>
    );
};

export default ChatList;