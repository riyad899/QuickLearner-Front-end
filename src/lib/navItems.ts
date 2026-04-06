import { NavSection } from "@/types/dashboard.types";
import { getDefaultDashboardRoute, UserRole } from "./authUtils";


export const getCommonNavItems = (role : UserRole) : NavSection[] => {
    const defaultDashboard = getDefaultDashboardRoute(role);
    return [
        {
            // title : "Dashboard",
            items : [
                {
                    title : "Home",
                    href : "/",
                    icon : "Home"
                },
                {
                    title : "Dashboard",
                    href : defaultDashboard,
                    icon : "LayoutDashboard"

                },
                {
                    title: "My Profile",
                    href: `/my-profile`,
                    icon: "User",
                },
            ]
        },
        {
            title : "Settings",
            items : [
                {
                    title : "Change Password",
                    href : "change-password",
                    icon : "Settings"
                }
            ]
        }
    ]
}


export const instructorNavItems : NavSection[] = [
    {
        title: "Instructor Workspace",
        items : [
            {
                title : "My Courses",
                href : "/instructor/dashboard/courses",
                icon : "BookOpen"
            },
            {
                title: "Course Analytics",
                href: "/instructor/dashboard/analytics",
                icon: "BarChart3",
            },
            {
                title: "Enrollments",
                href: "/instructor/dashboard/enrollments",
                icon: "Users",
            },
            {
                title: "Payouts",
                href: "/instructor/dashboard/payouts",
                icon: "Wallet",
            },
            {
                title: "Student Reviews",
                href: "/instructor/dashboard/reviews",
                icon: "Star",
            },
        ]
    }
]

export const adminNavItems: NavSection[] = [
    {
        title: "User Management",
        items: [
            {
                title: "Admins",
                href: "/admin/dashboard/admins-management",
                icon: "Shield",
            },
            {
                title: "Instructors",
                href: "/admin/dashboard/instructors-management",
                icon: "GraduationCap",
            },
            {
                title: "Students",
                href: "/admin/dashboard/students-management",
                icon: "Users",
            },
        ],
    },
    {
        title: "Course Management",
        items: [
            {
                title: "Courses",
                href: "/admin/dashboard/courses-management",
                icon: "BookOpen",
            },
            {
                title: "Categories",
                href: "/admin/dashboard/categories-management",
                icon: "FolderTree",
            },
            {
                title: "Bundles",
                href: "/admin/dashboard/bundles-management",
                icon: "Package",
            },
            {
                title: "Coupons",
                href: "/admin/dashboard/coupons-management",
                icon: "TicketPercent",
            },
            {
                title: "Payments",
                href: "/admin/dashboard/payments-management",
                icon: "CreditCard",
            },
            {
                title: "Refunds",
                href: "/admin/dashboard/refunds-management",
                icon: "Receipt",
            },
            {
                title: "Content Reviews",
                href: "/admin/dashboard/content-reviews",
                icon: "FileCheck2",
            },
            {
                title: "Platform Reviews",
                href: "/admin/dashboard/reviews-management",
                icon: "Star",
            },
        ],
    },
];

export const studentNavItems: NavSection[] = [
    {
        title: "Learning",
        items: [
            {
                title: "My Courses",
                href: "/dashboard/my-courses",
                icon: "BookOpen",
            },
            {
                title: "Wishlist",
                href: "/dashboard/wishlist",
                icon: "Heart",
            },
        ],
    },
    {
        title: "Progress",
        items: [
            {
                title: "Certificates",
                href: "/dashboard/certificates",
                icon: "BadgeCheck",
            },
            {
                title: "Learning Progress",
                href: "/dashboard/progress",
                icon: "Activity",
            },
        ],
    },
];

export const getNavItemsByRole = (role : UserRole) : NavSection[] => {
    const commonNavItems = getCommonNavItems(role);

    switch (role) {
        case "SUPER_ADMIN":
        case "ADMIN":
            return [...commonNavItems, ...adminNavItems];

        case "INSTRUCTOR":
            return [...commonNavItems, ...instructorNavItems];

        case "STUDENT":
            return [...commonNavItems, ...studentNavItems]
    }

    return commonNavItems;

}