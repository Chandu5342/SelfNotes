import mongoose from 'mongoose'

const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    companyName: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: [
        'Saved',
        'Applied',
        'Referral Requested',
        'Referral Received',
        'Assessment',
        'Interview',
        'Offer',
        'Rejected',
        'Withdrawn',
      ],
      default: 'Saved',
    },
    jobSource: { type: String, trim: true },
    jobLink: { type: String, trim: true },
    resumeUsed: { type: String, trim: true },
    appliedDate: { type: Date },
    deadline: { type: Date },
    referralRequested: { type: Boolean, default: false },
    referralStatus: { type: String, trim: true, default: 'Not Requested' },
    mailSent: { type: Boolean, default: false },
    linkedinSent: { type: Boolean, default: false },
    whatsappSent: { type: Boolean, default: false },
    response: { type: String, trim: true },
    notes: { type: String, trim: true },
    attachments: [
      {
        url: String,
        fileName: String,
        fileType: String,
      },
    ],
    nextFollowup: { type: Date },
    timeline: [
      {
        title: String,
        description: String,
        date: Date,
      },
    ],
    favorite: { type: Boolean, default: false },
  },
  { timestamps: true },
)

const Application = mongoose.model('Application', applicationSchema)
export default Application
