const asyncHandler = require('express-async-handler');
const Chat = require('../models/chatModel');
const User = require('../models/userModel');

const accessChat = asyncHandler(async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        console.log("User param not sent with request");
        return res.sendStatus(400);
    }

    var isChat = await Chat.find({
        isGroupChat: false,
        $and: [
            { users: { $elemMatch: {
                $eq: req.user._id
            }}},
            {
                users: { $elemMatch: { $eq: userId}}
            },
        ],
    })
    .populate("users", "-password")
    .populate("latestMessage");

    isChat = await User.populate(isChat, {
        path: "latestMessage.sender",
        select: "name pic email",
    });

    if (isChat.length > 0) {
        res.send(isChat[0]);
    } else {
        var chatData = {
            chatName: "sender",
            isGroupChat: false,
            users: [req.user._id, userId],
        };

        try {
            const createdChat = await Chat.create(chatData);

            const fullChat = await Chat.findOne({_id: createdChat._id}).populate(
                "users",
                "-password"
            );
            res.status(200).send(fullChat);
        } catch (error) {
            res.status(400);
            throw new Error(error.message);
        }
    }
});

const fetchChats = asyncHandler(async (req, res) => {
  try {
    const chats = await Chat.find({
      users: { $elemMatch: { $eq: req.user._id } },
    })
      .populate("users", "-password")
      .populate("groupAdmin", "-password")
      .populate("latestMessage")
      .sort({ updatedAt: -1 });

    const populatedChats = await User.populate(chats, {
      path: "latestMessage.sender",
      select: "name pic email",
    });

    res.status(200).json(populatedChats);

  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

const createGroupChat = asyncHandler(async (req, res) => {
  const { name, users } = req.body;

  if (!name || !users) {
    return res.status(400).json({
      message: "Please provide group name and users",
    });
  }

  let parsedUsers;

  try {
    parsedUsers = JSON.parse(users);
  } catch (error) {
    return res.status(400).json({
      message: "Users must be a valid JSON array",
    });
  }

  if (!Array.isArray(parsedUsers)) {
    return res.status(400).json({
      message: "Users must be an array",
    });
  }

  if (parsedUsers.length < 2) {
    return res.status(400).json({
      message: "Group chat needs at least 3 members",
    });
  }

  // add creator
  parsedUsers.push(req.user._id);

  // remove duplicates
  const uniqueUsers = [...new Set(parsedUsers.map(id => id.toString()))];

  try {
    const groupChat = await Chat.create({
      chatName: name.trim(),
      users: uniqueUsers,
      isGroupChat: true,
      groupAdmin: req.user._id,
    });

    const fullGroupChat = await Chat.findById(groupChat._id)
      .populate("users", "-password")
      .populate("groupAdmin", "-password");

    res.status(201).json(fullGroupChat);

  } catch (error) {
    res.status(400);
    throw new Error(error.message);
  }
});

const renameGroup = asyncHandler(async (req, res) => {
    const { chatId, chatName } = req.body;

    const updatedChat = await Chat.findByIdAndUpdate(
        chatId,
        {
            chatName: chatName,
        },
        {
            new: true,
        }
    )

    .populate("users", "-password")
    .populate("groupAdmin", "-password");

    if (!updatedChat) {
        res.status(404);
        throw new Error("Chat Not Found");
    } else {
        res.json(updatedChat);
    }
});

const addToGroup = asyncHandler(async (req, res) => {
  const { userId, chatId } = req.body;

  if (!userId || !chatId) {
    return res.status(400).json({
      message: "User ID and Chat ID required",
    });
  }

  const chat = await Chat.findById(chatId);

  if (!chat) {
    return res.status(404).json({ message: "Chat Not Found" });
  }

  // only admin can add
  if (chat.groupAdmin.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      message: "Only admin can add members",
    });
  }

  // prevent duplicate members
  if (chat.users.includes(userId)) {
    return res.status(400).json({
      message: "User already in group",
    });
  }

  const added = await Chat.findByIdAndUpdate(
    chatId,
    {
      $push: { users: userId },
    },
    { new: true }
  )
    .populate("users", "-password")
    .populate("groupAdmin", "-password");

  res.json(added);
});



const removeToGroup = asyncHandler(async (req, res) => {
  const { userId, chatId } = req.body;

  if (!userId || !chatId) {
    return res.status(400).json({
      message: "User ID and Chat ID required",
    });
  }

  const chat = await Chat.findById(chatId);

  if (!chat) {
    return res.status(404).json({ message: "Chat Not Found" });
  }

  // check admin
  if (chat.groupAdmin.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      message: "Only admin can remove members",
    });
  }

  // prevent admin removing themselves
  if (userId === chat.groupAdmin.toString()) {
    return res.status(400).json({
      message: "Admin cannot remove themselves. Use leave option.",
    });
  }

  // check if user is in group
  if (!chat.users.includes(userId)) {
    return res.status(400).json({
      message: "User is not in the group",
    });
  }

  const removed = await Chat.findByIdAndUpdate(
    chatId,
    {
      $pull: { users: userId },
    },
    { new: true }
  )
    .populate("users", "-password")
    .populate("groupAdmin", "-password");

  res.json(removed);
});


const leaveGroup = asyncHandler(async (req, res) => {
  const { chatId } = req.body;

  if (!chatId) {
    return res.status(400).json({ message: "Chat ID required" });
  }

  const chat = await Chat.findById(chatId);

  if (!chat) {
    return res.status(404).json({ message: "Chat Not Found" });
  }

  const userId = req.user._id;

  // remove user from group
  chat.users.pull(userId);

  // if admin leaves → transfer admin
  if (chat.groupAdmin.toString() === userId.toString()) {

    if (chat.users.length > 0) {
      chat.groupAdmin = chat.users[0]; // assign new admin
    } else {
      // no members left → delete group
      await chat.deleteOne();
      return res.json({ message: "Group deleted" });
    }
  }

  await chat.save();

  const updatedChat = await Chat.findById(chatId)
    .populate("users", "-password")
    .populate("groupAdmin", "-password");

  res.json(updatedChat);
});
const adminGroup = asyncHandler(async (req, res) => {
  const { chatId, newAdminId } = req.body;

  if (!chatId || !newAdminId) {
    return res.status(400).json({
      message: "Chat ID and new admin ID required",
    });
  }

  const chat = await Chat.findById(chatId);

  if (!chat) {
    return res.status(404).json({ message: "Chat not found" });
  }

  // check current admin
  if (chat.groupAdmin.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      message: "Only current admin can transfer ownership",
    });
  }

  // new admin must be member
  if (!chat.users.includes(newAdminId)) {
    return res.status(400).json({
      message: "New admin must be a group member",
    });
  }

  chat.groupAdmin = newAdminId;
  await chat.save();

  const updatedChat = await Chat.findById(chatId)
    .populate("users", "-password")
    .populate("groupAdmin", "-password");

  res.json(updatedChat);
});

const deleteGroup = asyncHandler(async (req, res) => {
  const { chatId } = req.body;

  if (!chatId) {
    return res.status(400).json({
      message: "Chat ID is required",
    });
  }

  const chat = await Chat.findById(chatId);

  if (!chat) {
    return res.status(404).json({
      message: "Group not found",
    });
  }

  // only admin can delete
  if (chat.groupAdmin.toString() !== req.user._id.toString()) {
    return res.status(403).json({
      message: "Only admin can delete the group",
    });
  }

  await chat.deleteOne();

  res.json({ message: "Group deleted successfully" });
});


module.exports = { accessChat,fetchChats, createGroupChat, renameGroup, addToGroup, removeToGroup, leaveGroup, adminGroup, deleteGroup };  