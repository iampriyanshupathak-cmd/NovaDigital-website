import React, { useState, useEffect } from 'react'
import { X, Upload, User, DollarSign, Briefcase, Mail, Phone, MapPin } from 'lucide-react'

export default function EmployeeModal({ isOpen, onClose, onSubmit, initialData = null }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: 'Engineering',
    position: '',
    salary: '',
    status: 'Active',
    location: '',
    photo: '',
  })

  useEffect(() => {
    if (initialData) {
      setFormData({
        firstName: initialData.firstName || '',
        lastName: initialData.lastName || '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        department: initialData.department || 'Engineering',
        position: initialData.position || '',
        salary: initialData.salary || '',
        status: initialData.status || 'Active',
        location: initialData.location || '',
        photo: initialData.photo || '',
      })
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        department: 'Engineering',
        position: '',
        salary: '',
        status: 'Active',
        location: '',
        photo: '',
      })
    }
  }, [initialData, isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.position) {
      alert('Please fill out all required fields!')
      return
    }
    onSubmit(formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <div>
            <h3 className="text-xl font-bold text-stone-100">
              {initialData ? 'Edit Employee Profile' : 'Add New Employee'}
            </h3>
            <p className="text-xs text-amber-500 font-medium mt-0.5">WorkforceX Directory Entry</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Photo Preview & URL input */}
          <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl bg-stone-950/60 border border-stone-800/80">
            <div className="h-20 w-20 rounded-2xl bg-stone-800 overflow-hidden border-2 border-amber-600/50 flex items-center justify-center flex-shrink-0">
              {formData.photo ? (
                <img src={formData.photo} alt="Preview" className="h-full w-full object-cover" />
              ) : (
                <User className="h-8 w-8 text-stone-500" />
              )}
            </div>
            <div className="flex-1 space-y-1.5 w-full">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Profile Photo URL</label>
              <div className="relative">
                <input
                  type="url"
                  name="photo"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.photo}
                  onChange={handleChange}
                  className="w-full rounded-xl bg-stone-900 border border-stone-800 px-3.5 py-2 text-xs text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
                />
              </div>
              <p className="text-[11px] text-stone-500">Provide an image link or leave empty for default avatar</p>
            </div>
          </div>

          {/* Form Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">First Name *</label>
              <input
                type="text"
                name="firstName"
                required
                placeholder="e.g. Alexander"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Last Name *</label>
              <input
                type="text"
                name="lastName"
                required
                placeholder="e.g. Vance"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Work Email *</label>
              <input
                type="email"
                name="email"
                required
                placeholder="alex.vance@workforcex.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Phone Number</label>
              <input
                type="text"
                name="phone"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
              >
                <option value="Engineering">Engineering</option>
                <option value="Product & Design">Product & Design</option>
                <option value="Marketing">Marketing</option>
                <option value="HR & Operations">HR & Operations</option>
                <option value="Finance">Finance</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Job Title / Position *</label>
              <input
                type="text"
                name="position"
                required
                placeholder="e.g. Senior Frontend Engineer"
                value={formData.position}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Annual Salary ($)</label>
              <input
                type="number"
                name="salary"
                placeholder="e.g. 105000"
                value={formData.salary}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Employment Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-stone-400">Office Location</label>
            <input
              type="text"
              name="location"
              placeholder="e.g. New York, USA"
              value={formData.location}
              onChange={handleChange}
              className="w-full rounded-xl bg-stone-950 border border-stone-800 px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-stone-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-stone-800 text-stone-400 hover:text-stone-200 hover:bg-stone-800 font-semibold text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-semibold text-sm shadow-lg transition-all"
            >
              {initialData ? 'Save Changes' : 'Create Employee'}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
