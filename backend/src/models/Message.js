import mongoose from 'mongoose';

const MessageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  text: { type: String, required: true },
  date: { type: String, default: 'Just now' },
  receiver: { type: String, required: true }
}, { timestamps: true });

const Message = mongoose.models.Message || mongoose.model('Message', MessageSchema);
export default Message;
