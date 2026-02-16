const express = require('express');
const { protect } = require("../middleware/authMiddleware");
const { accessChat, fetchChats, createGroupChat, renameGroup, addToGroup, removeToGroup, leaveGroup, adminGroup, deleteGroup } = require('../controllers/chatController');

const router = express.Router();

router.route('/').post(protect, accessChat);
router.route('/').get(protect, fetchChats);
router.route('/group').post(protect, createGroupChat);
router.route('/rename').put(protect, renameGroup);
router.route('/groupremove').put(protect, removeToGroup);
router.route('/groupadd').put(protect, addToGroup);
router.put("/group/leave", protect, leaveGroup);
router.put("/group/admin", protect, adminGroup);
router.delete("/group/delete", protect, deleteGroup);

module.exports = router;