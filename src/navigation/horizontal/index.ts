// ** Type import
import { HorizontalNavItemsType } from 'src/@core/layouts/types'

const navigation = (): HorizontalNavItemsType => {
  return [
    {
      title: 'Dashboard',
      icon: 'tabler:dashboard',
      path: '/dashboard'
    },
    {
      title: 'Customers',
      icon: 'tabler:users',
      path: '/customers'
    },
    {
      title: 'Client Account',
      icon: 'tabler:building',
      path: '/client-account'
    },
    {
      title: 'Merchant & Offers',
      icon: 'tabler:shopping-cart',
      path: '/merchant-offers'
    },
    {
      title: 'Program Management',
      icon: 'tabler:checklist',
      path: '/program-management'
    },
    {
      title: 'Marketing',
      icon: 'tabler:speakerphone',
      path: '/marketing'
    },
    {
      title: 'Content Management',
      icon: 'tabler:file-text',
      path: '/content-management'
    },
    {
      title: 'Ticket Management',
      icon: 'tabler:ticket',
      path: '/ticket-management'
    },
    {
      title: 'Admin',
      icon: 'tabler:user',
      children: [
        {
          title: 'Admin Users',
          path: '/admin/admin-users'
        },
        {
          title: 'User Permissions',
          path: '/admin/user-permissions'
        },
        {
          title: 'User Roles',
          path: '/admin/user-roles'
        },
        {
          title: 'Workflows Approvals',
          path: '/admin/workflows-approvals'
        },
        {
          title: 'Configurations',
          path: '/admin/configurations'
        }
      ]
    },
    {
      title: 'Reports',
      icon: 'tabler:chart-pie',
      path: '/reports'
    },
    {
      title: 'Activity Log',
      icon: 'tabler:clock-hour-4',
      path: '/activity-log'
    }
  ]
}

export default navigation


