const ChatBody = ({ messages, currentUserId }) => {
    const isURL = (text) => {
        const urlRegex = /^(https?:\/\/)?([\w\-]+\.)+[\w\-]{2,}(\/\S*)?$/i;
        return urlRegex.test(text);
    };

    return (
        <div className="border rounded p-3 mb-2" style={{ height: '300px', overflowY: 'scroll' }}>
            {Object.values(messages).map((msg, idx) => {
                const isMsgURL = isURL(msg.message);
                // const linkPreviewattributes = null ;
                // if(isMsgURL){
                    // linkPreviewattributes = generateLinkPreview(msg.message);
                // }

                return (
                    <div key={idx}>
                        {
                        !isURL(msg.message) && 
                        <div className={`mb-2 ${msg.from === currentUserId ? 'text-end' : 'text-start'}`}>
                            <div className={`p-2 rounded ${msg.from === currentUserId ? 'bg-primary text-white' : 'bg-light'}`}>
                                <div>{msg.message}</div>
                            </div>
                        </div>
                        }
                        {
                            // url , title , desc , image
                            isURL(msg.message) && 
                            <div>
                                {msg.message} - LinkPreview
                            </div>

                        }
                    </div>
                )
            })}
        </div>
    );
}
export default ChatBody;