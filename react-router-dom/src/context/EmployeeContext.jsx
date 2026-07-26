import React, { createContext, useContext, useState, useEffect } from 'react'

const EmployeeContext = createContext()

const initialEmployees = [
  {
    id: 'EMP-1001',
    firstName: 'Sarah',
    lastName: 'Jenkins',
    email: 'sarah.j@workforcex.com',
    phone: '+1 (555) 234-5678',
    department: 'Engineering',
    position: 'Senior Full Stack Lead',
    salary: 125000,
    status: 'Active',
    joinDate: '2021-03-15',
    attendance: '98%',
    location: 'New York, USA',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
    skills: ['React', 'Node.js', 'System Architecture', 'AWS'],
  },
  {
    id: 'EMP-1002',
    firstName: 'Marcus',
    lastName: 'Vance',
    email: 'marcus.v@workforcex.com',
    phone: '+1 (555) 345-6789',
    department: 'Product & Design',
    position: 'Principal UI/UX Designer',
    salary: 110000,
    status: 'Active',
    joinDate: '2020-08-10',
    attendance: '96%',
    location: 'San Francisco, USA',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=250&q=80',
    skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
  },
  {
    id: 'EMP-1003',
    firstName: 'Amara',
    lastName: 'Okonkwo',
    email: 'amara.o@workforcex.com',
    phone: '+1 (555) 456-7890',
    department: 'Marketing',
    position: 'Head of Growth Marketing',
    salary: 98000,
    status: 'Active',
    joinDate: '2022-01-20',
    attendance: '99%',
    location: 'London, UK',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
    skills: ['SEO Strategy', 'Campaign Analytics', 'Content Strategy'],
  },
  {
    id: 'EMP-1004',
    firstName: 'David',
    lastName: 'Chen',
    email: 'david.c@workforcex.com',
    phone: '+1 (555) 567-8901',
    department: 'Engineering',
    position: 'DevOps Engineer',
    salary: 115000,
    status: 'On Leave',
    joinDate: '2021-11-05',
    attendance: '94%',
    location: 'Seattle, USA',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'Terraform'],
  },
  {
    id: 'EMP-1005',
    firstName: 'Elena',
    lastName: 'Rostova',
    email: 'elena.r@workforcex.com',
    phone: '+1 (555) 678-9012',
    department: 'HR & Operations',
    position: 'Senior HR Business Partner',
    salary: 92000,
    status: 'Active',
    joinDate: '2019-05-12',
    attendance: '97%',
    location: 'Berlin, Germany',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
    skills: ['Talent Acquisition', 'Employee Relations', 'Compliance'],
  },
  {
    id: 'EMP-1006',
    firstName: 'Robert',
    lastName: 'Kim',
    email: 'robert.k@workforcex.com',
    phone: '+1 (555) 789-0123',
    department: 'Finance',
    position: 'Financial Controller',
    salary: 105000,
    status: 'Inactive',
    joinDate: '2018-09-01',
    attendance: '90%',
    location: 'Chicago, USA',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    skills: ['Financial Modeling', 'Auditing', 'Budget Planning'],
  },
  {
    id: 'EMP-1007',
    firstName: 'Sophia',
    lastName: 'Martinez',
    email: 'sophia.m@workforcex.com',
    phone: '+1 (555) 890-1234',
    department: 'Product & Design',
    position: 'UX Researcher',
    salary: 88000,
    status: 'Active',
    joinDate: '2023-02-14',
    attendance: '100%',
    location: 'Austin, USA',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80',
    skills: ['Usability Testing', 'Card Sorting', 'Data Synthesis'],
  },
  {
    id: 'EMP-1008',
    firstName: 'Liam',
    lastName: 'Gallagher',
    email: 'liam.g@workforcex.com',
    phone: '+1 (555) 901-2345',
    department: 'Engineering',
    position: 'Frontend React Developer',
    salary: 95000,
    status: 'Active',
    joinDate: '2022-07-18',
    attendance: '95%',
    location: 'Toronto, Canada',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=250&q=80',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit'],
  },
]

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('workforcex_employees')
    return saved ? JSON.parse(saved) : initialEmployees
  })

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('workforcex_theme') || 'dark'
  })

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDept, setSelectedDept] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')
  
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem('workforcex_employees', JSON.stringify(employees))
  }, [employees])

  useEffect(() => {
    localStorage.setItem('workforcex_theme', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const addEmployee = (newEmpData) => {
    const newEmp = {
      id: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
      attendance: '100%',
      skills: newEmpData.skills ? newEmpData.skills.split(',').map((s) => s.trim()) : ['React', 'Communication'],
      photo: newEmpData.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
      joinDate: newEmpData.joinDate || new Date().toISOString().split('T')[0],
      ...newEmpData,
      salary: Number(newEmpData.salary) || 75000,
    }
    setEmployees([newEmp, ...employees])
    showToast(`Employee ${newEmp.firstName} ${newEmp.lastName} added successfully!`)
  }

  const updateEmployee = (id, updatedData) => {
    setEmployees(
      employees.map((emp) =>
        emp.id === id
          ? {
              ...emp,
              ...updatedData,
              salary: Number(updatedData.salary) || emp.salary,
              skills: typeof updatedData.skills === 'string'
                ? updatedData.skills.split(',').map((s) => s.trim())
                : emp.skills,
            }
          : emp
      )
    )
    showToast(`Employee details updated successfully!`, 'info')
  }

  const deleteEmployee = (id) => {
    const empToDelete = employees.find((e) => e.id === id)
    setEmployees(employees.filter((emp) => emp.id !== id))
    showToast(`Employee ${empToDelete ? empToDelete.firstName : id} removed.`, 'warning')
  }

  const exportToCSV = () => {
    if (employees.length === 0) {
      showToast('No employees to export.', 'warning')
      return
    }

    const headers = ['ID,First Name,Last Name,Email,Phone,Department,Position,Salary,Status,Join Date']
    const rows = employees.map(
      (e) =>
        `"${e.id}","${e.firstName}","${e.lastName}","${e.email}","${e.phone}","${e.department}","${e.position}","${e.salary}","${e.status}","${e.joinDate}"`
    )

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n')
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `WorkforceX_Employees_${new Date().toISOString().split('T')[0]}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    showToast('Employee roster exported to CSV file!', 'success')
  }

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        theme,
        toggleTheme,
        searchQuery,
        setSearchQuery,
        selectedDept,
        setSelectedDept,
        selectedStatus,
        setSelectedStatus,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        exportToCSV,
        toast,
        showToast,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  )
}

export function useEmployee() {
  return useContext(EmployeeContext)
}
