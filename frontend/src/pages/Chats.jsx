import ChatBox from "../components/ChatBox";
import ChatBoxGrp from "../components/ChatBoxGrp";
import MyChats from "../components/MyChats";
import { ChatState } from "../context/ChatProvider";

const Chats = () => {
  const { user } = ChatState();

  return (
    <div>
      <div className="flex space-between w-full">
      {user && <MyChats />}
      {/* {user && <ChatBox />} */}
      {user && <ChatBoxGrp />}
</div>
    </div>
  )
}

export default Chats
