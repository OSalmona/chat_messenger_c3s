
import React, { useEffect, useState } from 'react';
import ChatList from './ChatList';
import ChatBody from './ChatBody';
import ChatBox from './ChatBox';

const ChatApp = ({ loggedUser, users }) => {
    const [myTabId] = useState(loggedUser.id);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState({});
    const [channel] = useState(new BroadcastChannel('chat_channel'));

    const getChatKey = (user1, user2) => {
        return [user1, user2].sort().join('-');
    };

    const chatKey = selectedUser ? getChatKey(myTabId, selectedUser.id) : null;

    useEffect(() => {
        const handleMessage = (event) => {
            const { type, from, to, message, timestamp } = event.data;

            if (type === 'MESSAGE' && to === myTabId) {
                const key = getChatKey(from, to);

                setMessages(prev => ({
                    ...prev,
                    [key]: [...(prev[key] || []), { from, message, timestamp }]
                }));
            }
        };

        channel.onmessage = handleMessage;

        return () => {
            channel.close();
        };
    }, [myTabId, channel]);

    const handleSend = (msg) => {
        if (!selectedUser) return;

        const timestamp = Date.now();
        const from = myTabId;
        const to = selectedUser.id;
        const key = getChatKey(from, to);

        // Broadcast to the other tab/user
        channel.postMessage({
            type: 'MESSAGE',
            from,
            to,
            message: msg,
            timestamp
        });

        setMessages(prev => ({
            ...prev,
            [key]: [...(prev[key] || []), { from, message: msg, timestamp }]
        }));
    };

    return (
        <div className="row">
            <div className="col-md-4">
                <ChatList
                    users={users}
                    onSelect={setSelectedUser}
                    selected={selectedUser?.id}
                />
            </div>

            <div className="col-md-8 d-flex flex-column">
                <ChatBody
                    messages={messages[chatKey] || []}
                    currentUserId={myTabId}
                />
                {selectedUser && <ChatBox onSend={handleSend} />}
            </div>
        </div>
    );
};

export default ChatApp;