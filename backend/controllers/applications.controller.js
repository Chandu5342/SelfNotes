import Application from '../models/Application.js'

export const createApplication = async (req, res) => {
  const application = await Application.create({ user: req.user.id, ...req.body })
  res.status(201).json({ success: true, data: application })
}

export const getApplications = async (req, res) => {
  const query = { user: req.user.id }
  const { search, status, sort } = req.query

  if (search) {
    query.$or = [
      { companyName: new RegExp(search, 'i') },
      { role: new RegExp(search, 'i') },
      { notes: new RegExp(search, 'i') },
    ]
  }
  if (status) query.status = status

  let items = Application.find(query)
  if (sort === 'newest') items = items.sort({ createdAt: -1 })
  if (sort === 'oldest') items = items.sort({ createdAt: 1 })
  if (sort === 'company') items = items.sort({ companyName: 1 })

  const applications = await items
  res.json({ success: true, data: applications })
}

export const getApplicationById = async (req, res) => {
  const application = await Application.findOne({ _id: req.params.id, user: req.user.id })
  if (!application) return res.status(404).json({ success: false, message: 'Application not found' })
  res.json({ success: true, data: application })
}

export const updateApplication = async (req, res) => {
  const application = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true, runValidators: true },
  )
  if (!application) return res.status(404).json({ success: false, message: 'Application not found' })
  res.json({ success: true, data: application })
}

export const deleteApplication = async (req, res) => {
  const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user.id })
  if (!application) return res.status(404).json({ success: false, message: 'Application not found' })
  res.json({ success: true, message: 'Application deleted' })
}

export const applicationStats = async (req, res) => {
  const applications = await Application.find({ user: req.user.id })
  const total = applications.length
  const offers = applications.filter((item) => item.status === 'Offer').length
  const interviews = applications.filter((item) => item.status === 'Interview').length
  const pending = applications.filter((item) => ['Saved', 'Applied', 'Referral Requested', 'Referral Received', 'Assessment'].includes(item.status)).length
  res.json({ success: true, data: { total, offers, interviews, pending } })
}
