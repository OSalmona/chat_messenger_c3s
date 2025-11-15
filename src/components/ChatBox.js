import { useState } from "react";
const ChatBox = ({ onSend }) => {
    const [msg, setMsg] = useState('');

    const handleSend = () => {
        if (msg.trim()) {
            onSend(msg.trim());
            setMsg('');
        }
    };

    return (
        <div className="input-group">
            <input
                type="text"
                className="form-control"
                placeholder="Type a message"
                value={msg}
                onChange={e => setMsg(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button className="btn btn-primary" onClick={handleSend}>Send</button>
        </div>
    );
};

export default ChatBox;