/* Magnet Tibeb Admin — mock fixtures (UI only, no backend) */
window.AdminMock = (function () {
  const IMG = {
    kemis: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-PyaAmnOAnH9vtnDmjDWupowURb9496MeyTy6H-IUNJz4ClxWHczuFuEbuBptghgqmuIlg1FtTxK0jpA8HwSBDMfCF5N5gE8OCIMbD2FzxISEX48W341tlnew3o9Q1R2smZKOeQhmc7-HGE4X5tgacUenybeAo9BO69xRbbAUs-YztkN7t5AZsNzTPBgPhesCo9Ppu0zq6pea-Cv-_lRXrXL8kKQC4uWYsaAj-APRlMINd7gH8shAkw',
    gabi: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9KxJQKC3rVBp4cPNUR-yT0Wd67DKXbecn7SCQbs3Fyecouoa7pROeR38ZaKho1VyXVsaq892_fRmpO3OvEsPN6psdOv-Lbg1SV-TDqX_6ApC99xH5nu1fdFB9_Po5E2AHJxqv_YibcjT29mdtyv_QJ31FtVFiZD8zPxXcRu0qL9K9cW_FD8zj9NXYECK93EUkcw7l3YRgrj4vqffEd1qb80DsONPkucSw-RuB05YNfn1JsoC1E06LoQ',
    netela: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD34UA0XtpoMmaPIUDsApe9Ns2e5m__mw1QvzCHchtvS91542kupYm6sHc8MK0TE1LdL8D9FRp5ZWKJPfwFTZZIIp37QIsNKm_SUCTz3YVnTl4awSnykX9JFhrfQliD1zGvHozXpFwai82By7a3FihW0BvGZJhyxa83Rt6tU2E0Q9KZ1XxNUr0JpvwO9LKZGxJ8Jsbj_iuK73RNJZ5KFt7aeLmkbFoUYNk0zb68LWZYFY2Q4CqrDFmqOQ',
    kids: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhwNLdZFNWORkWKRrIMhvygHTIi4VtcxfBJRcu9rVJ446AKyMGq4tbSxcIK41xfJgqLxorlmYfWurB2TbYMeih4uOKnURy5es9xM-GMi8KGQISix-4ICsNU8avw-Vldc-TQVPcLCBKCca76hoXFEXsnZaVC3yza3BdqIw4Z3ApiaXSxkxxTRH3oIMtxlECDXdGg8M9JOr5ScT_c2w7pHFNVnvW2pf25n2vywfD55cRrxDZPcxCGa44Dg'
  };

  return {
    user: { name: 'Admin User', email: 'admin@magnettibeb.com', initials: 'AU' },

    notifications: [
      { id: 1, title: 'Assignment declined', body: 'Tigist B. declined MAG-00272 embroider role.', time: '12 min ago', urgent: true },
      { id: 2, title: 'New custom inquiry', body: 'Helina Wolde submitted a Kemis custom request.', time: '1 hr ago', urgent: false },
      { id: 3, title: 'Fitting tomorrow', body: 'Abebech Tadesse · MAG-00260 · 10:00 AM', time: '3 hr ago', urgent: false }
    ],

    pipeline: { pending: 2, quoted: 1, approved: 2, in_production: 3, completed: 2 },

    attention: { pending_payments: 2, zero_stock: 1, unassigned_production: 1 },

    upcomingFittings: [
      { id: 260, order_code: 'MAG-00260', customer_name: 'Abebech Tadesse', scheduled_at: 'Aug 27, 10:00 AM', status: 'approved', status_label: 'Approved' },
      { id: 272, order_code: 'MAG-00272', customer_name: 'Yonas Gebremedhin', scheduled_at: 'Aug 28, 2:30 PM', status: 'in_production', status_label: 'In Production' },
      { id: 281, order_code: 'MAG-00281', customer_name: 'Bethlehem Alemu', scheduled_at: 'Aug 29, 11:00 AM', status: 'quoted', status_label: 'Quoted' }
    ],

    recentOrders: [
      { id: 290, order_code: 'MAG-00290', customer_name: 'Helina Wolde', type: 'custom', type_label: 'Custom', status: 'pending', status_label: 'Pending', created_at: 'Aug 26' },
      { id: 288, order_code: 'MAG-00288', customer_name: 'Dawit Kassa', type: 'ready_made', type_label: 'Ready-made', status: 'pending', status_label: 'Pending', created_at: 'Aug 25' },
      { id: 272, order_code: 'MAG-00272', customer_name: 'Yonas Gebremedhin', type: 'informal', type_label: 'Informal', status: 'in_production', status_label: 'In Production', created_at: 'Aug 24' },
      { id: 260, order_code: 'MAG-00260', customer_name: 'Abebech Tadesse', type: 'custom', type_label: 'Custom', status: 'approved', status_label: 'Approved', created_at: 'Aug 23' }
    ],

    staffCounts: {
      total: 9, active: 8, inactive: 1,
      by_role: { admin: 1, tailor: 3, embroider: 2, fert: 2, inspector: 1 }
    },

    orders: [
      {
        id: 260, order_code: 'MAG-00260', type: 'custom', type_label: 'Custom',
        customer_name: 'Abebech Tadesse', customer_phone: '+251 91 102 9384',
        quantity: 1, total_price: 18500, deposit: 9250, receipt_url: null,
        status: 'approved', status_label: 'Approved', created_at: 'Aug 23, 2026',
        garment: 'Imperial Menesegene Kemis', category_label: 'Women', image_url: IMG.kemis,
        is_tailor_done: false, is_embroider_done: false, is_fert_done: false, is_final_tailor_done: false,
        is_inspector_confirmed: false, is_remaining_paid: false, all_assignments_accepted: true,
        required_staff_roles: ['tailor', 'embroider', 'fert'],
        allowed_production_steps: ['tailor', 'embroider', 'fert', 'final_tailor'],
        current_step_label: 'Awaiting acceptance', step_kind: 'acceptance',
        tailor: 'Tigist B.', embroider: 'Solomon T.', fert: 'Master Kassahun', gender: 'female',
        location_id: 'addis'
      },
      {
        id: 272, order_code: 'MAG-00272', type: 'informal', type_label: 'Informal',
        customer_name: 'Yonas Gebremedhin', customer_phone: '+251 92 445 1109',
        quantity: 1, total_price: 11500, deposit: 5000, receipt_url: null,
        status: 'in_production', status_label: 'In Production', created_at: 'Aug 24, 2026',
        garment: 'Heavy Traditional Gabi', category_label: 'Men', image_url: IMG.gabi,
        is_tailor_done: true, is_embroider_done: false, is_fert_done: false, is_final_tailor_done: false,
        is_inspector_confirmed: false, is_remaining_paid: false, all_assignments_accepted: true,
        required_staff_roles: ['tailor', 'embroider'],
        allowed_production_steps: ['tailor', 'embroider', 'fert'],
        current_step_label: 'Embroider assembling', step_kind: 'production',
        tailor: 'Elena M.', embroider: 'Helina W.', fert: 'Master Haile', gender: 'male',
        location_id: 'mekelle'
      },
      {
        id: 281, order_code: 'MAG-00281', type: 'custom', type_label: 'Custom',
        customer_name: 'Bethlehem Alemu', customer_phone: '+251 91 330 9942',
        quantity: 1, total_price: 22000, deposit: 11000, receipt_url: null,
        status: 'quoted', status_label: 'Quoted', created_at: 'Aug 22, 2026',
        garment: 'Velvet Trim Habesha Kemis', category_label: 'Women', image_url: IMG.kemis,
        is_tailor_done: false, is_embroider_done: false, is_fert_done: false, is_final_tailor_done: false,
        is_inspector_confirmed: false, is_remaining_paid: false, all_assignments_accepted: false,
        required_staff_roles: ['tailor', 'embroider', 'fert'],
        allowed_production_steps: ['tailor', 'embroider', 'fert', 'final_tailor'],
        current_step_label: 'Awaiting customer agreement', step_kind: 'inquiry',
        tailor: 'Tigist B.', embroider: 'Solomon T.', fert: 'Master Kassahun', gender: 'female',
        location_id: 'addis'
      },
      {
        id: 288, order_code: 'MAG-00288', type: 'ready_made', type_label: 'Ready-made',
        customer_name: 'Dawit Kassa', customer_phone: '+251 91 554 2210',
        quantity: 1, total_price: 6800, deposit: 6800, receipt_url: '#',
        status: 'pending', status_label: 'Pending', created_at: 'Aug 25, 2026',
        garment: 'Royal Gold Leaf Netela', category_label: 'Women', image_url: IMG.netela,
        is_tailor_done: false, is_embroider_done: false, is_fert_done: false, is_final_tailor_done: false,
        is_inspector_confirmed: false, is_remaining_paid: true, all_assignments_accepted: true,
        required_staff_roles: [], allowed_production_steps: [],
        current_step_label: 'Review receipt', step_kind: 'inquiry',
        tailor: '—', embroider: '—', fert: '—', gender: 'female',
        location_id: 'addis'
      },
      {
        id: 290, order_code: 'MAG-00290', type: 'custom', type_label: 'Custom',
        customer_name: 'Helina Wolde', customer_phone: '+251 94 882 3011',
        quantity: 1, total_price: 0, deposit: 0, receipt_url: null,
        status: 'pending', status_label: 'Pending', created_at: 'Aug 26, 2026',
        garment: 'Custom Design Inquiry', category_label: 'Women', image_url: IMG.kids,
        is_tailor_done: false, is_embroider_done: false, is_fert_done: false, is_final_tailor_done: false,
        is_inspector_confirmed: false, is_remaining_paid: false, all_assignments_accepted: false,
        required_staff_roles: [], allowed_production_steps: [],
        current_step_label: 'Review inquiry', step_kind: 'inquiry',
        tailor: '—', embroider: '—', fert: '—', gender: 'female',
        location_id: 'mekelle'
      },
      {
        id: 245, order_code: 'MAG-00245', type: 'custom', type_label: 'Custom',
        customer_name: 'Sara Mekonnen', customer_phone: '+251 93 111 2200',
        quantity: 1, total_price: 16500, deposit: 16500, receipt_url: null,
        status: 'inspection_completed', status_label: 'Inspection Done', created_at: 'Aug 18, 2026',
        garment: 'Heirloom Wedding Kemis', category_label: 'Women', image_url: IMG.kemis,
        is_tailor_done: true, is_embroider_done: true, is_fert_done: true, is_final_tailor_done: true,
        is_inspector_confirmed: true, is_remaining_paid: false, all_assignments_accepted: true,
        required_staff_roles: ['tailor', 'embroider', 'fert'],
        allowed_production_steps: ['tailor', 'embroider', 'fert', 'final_tailor'],
        current_step_label: 'Awaiting remaining payment', step_kind: 'payment',
        tailor: 'Tigist B.', embroider: 'Solomon T.', fert: 'Master Kassahun', gender: 'female',
        location_id: 'addis'
      },
      {
        id: 230, order_code: 'MAG-00230', type: 'ready_made', type_label: 'Ready-made',
        customer_name: 'Kidist Hailu', customer_phone: '+251 91 777 8899',
        quantity: 2, total_price: 16400, deposit: 16400, receipt_url: '#',
        status: 'completed', status_label: 'Completed', created_at: 'Aug 10, 2026',
        garment: "Children's Heirloom Set", category_label: 'Kids', image_url: IMG.kids,
        is_tailor_done: true, is_embroider_done: true, is_fert_done: true, is_final_tailor_done: true,
        is_inspector_confirmed: true, is_remaining_paid: true, all_assignments_accepted: true,
        required_staff_roles: [], allowed_production_steps: [],
        current_step_label: 'Completed', step_kind: 'completed',
        tailor: '—', embroider: '—', fert: '—', gender: 'female',
        location_id: 'mekelle'
      },
      {
        id: 210, order_code: 'MAG-00210', type: 'custom', type_label: 'Custom',
        customer_name: 'Mulugeta Assefa', customer_phone: '+251 92 333 4455',
        quantity: 1, total_price: 9000, deposit: 0, receipt_url: null,
        status: 'rejected', status_label: 'Rejected', created_at: 'Aug 05, 2026',
        garment: 'Bespoke Tibeb Suit', category_label: 'Men', image_url: IMG.gabi,
        is_tailor_done: false, is_embroider_done: false, is_fert_done: false, is_final_tailor_done: false,
        is_inspector_confirmed: false, is_remaining_paid: false, all_assignments_accepted: false,
        required_staff_roles: [], allowed_production_steps: [],
        current_step_label: 'Rejected', step_kind: 'inquiry',
        tailor: '—', embroider: '—', fert: '—', gender: 'male',
        location_id: 'addis'
      }
    ],

    measurementsDemo: {
      female: {
        bust: '94 cm', waist: '76 cm', hips: '102 cm', shoulder: '40 cm',
        sleeve: '58 cm', dress_length: '145 cm', neck: '36 cm',
        across_back: '36 cm', armhole: '42 cm', skirt_length: '98 cm',
        chest_height: '26 cm', waist_to_hip: '22 cm', sleeve_width: '16 cm'
      },
      male: {
        chest: '108 cm', waist: '90 cm', shoulder: '48 cm', sleeve: '66 cm',
        neck: '40 cm', length: '110 cm', hip: '104 cm', thigh: '62 cm'
      }
    },

    collections: [
      { id: 1, name: 'Imperial Menesegene Kemis', name_am: 'ኢምፔሪያል መነሰገኔ ቀሚስ', category: 'women', category_label: 'Women', price: 18500, status: 'available', image_url: IMG.kemis, description: 'Hand-woven royal kemis with gold chevron leaf.', images_count: 4 },
      { id: 2, name: 'Heavy Traditional Gabi', name_am: 'ከባድ ባህላዊ ጋቢ', category: 'men', category_label: 'Men', price: 11500, status: 'available', image_url: IMG.gabi, description: 'Thick Axumite border gabi for ceremonies.', images_count: 3 },
      { id: 3, name: 'Royal Gold Leaf Netela', name_am: 'የወርቅ ቅጠል ነጠላ', category: 'women', category_label: 'Women', price: 6800, status: 'available', image_url: IMG.netela, description: 'Lightweight netela with imperial gold weave.', images_count: 2 },
      { id: 4, name: "Children's Heirloom Set", name_am: 'የልጆች ቅርስ ስብስብ', category: 'kids', category_label: 'Kids', price: 8200, status: 'available', image_url: IMG.kids, description: 'Matching kemis & scarf for young heirs.', images_count: 5 },
      { id: 5, name: 'Gonderian Diamond Kemis', name_am: 'ጎንደራዊ አልማዝ ቀሚስ', category: 'women', category_label: 'Women', price: 21000, status: 'unavailable', image_url: IMG.kemis, description: 'Diamond lattice tibeb — seasonal hold.', images_count: 3 },
      { id: 6, name: 'Lalibela Cross Suit', name_am: 'ላሊበላ መስቀል ሱት', category: 'men', category_label: 'Men', price: 24500, status: 'available', image_url: IMG.gabi, description: 'Bespoke men\'s tibeb suit motif.', images_count: 4 }
    ],

    staff: [
      { id: 1, code: 'STF-001', name: 'Admin User', email: 'admin@magnettibeb.com', role: 'admin', role_label: 'Admin', status: 'active', phone: '+251 91 000 0001', notes: '', location_id: 'all' },
      { id: 2, code: 'STF-002', name: 'Tigist B.', email: 'tigist@magnettibeb.com', role: 'tailor', role_label: 'Tailor', status: 'active', phone: '+251 91 111 2200', notes: 'Lead couture tailor', location_id: 'addis' },
      { id: 3, code: 'STF-003', name: 'Elena M.', email: 'elena@magnettibeb.com', role: 'tailor', role_label: 'Tailor', status: 'active', phone: '+251 91 222 3300', notes: 'Also designer', location_id: 'addis' },
      { id: 4, code: 'STF-004', name: 'Solomon T.', email: 'solomon@magnettibeb.com', role: 'embroider', role_label: 'Embroiderer', status: 'active', phone: '+251 91 333 4400', notes: '', location_id: 'addis' },
      { id: 5, code: 'STF-005', name: 'Helina W.', email: 'helina@magnettibeb.com', role: 'embroider', role_label: 'Embroiderer', status: 'active', phone: '+251 91 444 5500', notes: '', location_id: 'mekelle' },
      { id: 6, code: 'STF-006', name: 'Master Kassahun', email: 'kassahun@magnettibeb.com', role: 'fert', role_label: 'Fert', status: 'active', phone: '+251 91 555 6600', notes: 'Finishing & packaging', location_id: 'addis' },
      { id: 7, code: 'STF-007', name: 'Master Haile', email: 'haile@magnettibeb.com', role: 'fert', role_label: 'Fert', status: 'inactive', phone: '+251 91 666 7700', notes: 'On leave', location_id: 'mekelle' },
      { id: 8, code: 'STF-008', name: 'Yonas G.', email: 'yonas@magnettibeb.com', role: 'inspector', role_label: 'Inspector', status: 'active', phone: '+251 91 777 8800', notes: 'QC lead', location_id: 'addis' },
      { id: 9, code: 'STF-009', name: 'Meron A.', email: 'meron@magnettibeb.com', role: 'tailor', role_label: 'Tailor', status: 'active', phone: '+251 91 888 9900', notes: 'Mekelle lead tailor', location_id: 'mekelle' }
    ],

    payments: [
      { id: 1, staff_name: 'Tigist B.', role_label: 'Tailor', amount: 4500, paid_at: 'Aug 20, 2026', recorded_by: 'Admin User', notes: 'August piecework', edited: false },
      { id: 2, staff_name: 'Solomon T.', role_label: 'Embroiderer', amount: 3800, paid_at: 'Aug 20, 2026', recorded_by: 'Admin User', notes: 'Gold leaf orders', edited: true },
      { id: 3, staff_name: 'Master Kassahun', role_label: 'Fert', amount: 3200, paid_at: 'Aug 18, 2026', recorded_by: 'Admin User', notes: '', edited: false },
      { id: 4, staff_name: 'Elena M.', role_label: 'Tailor', amount: 4100, paid_at: 'Aug 15, 2026', recorded_by: 'Admin User', notes: 'Wedding rush', edited: false }
    ],

    itemTypes: [
      { id: 1, name: 'Organic Ethiopian Cotton', unit: 'bolts', on_hand: 45, status: 'in_stock', location_id: 'addis' },
      { id: 2, name: '24K Gold Leaf Thread', unit: 'spools', on_hand: 18, status: 'in_stock', location_id: 'addis' },
      { id: 3, name: 'Crimson Silk Embroidery', unit: 'spools', on_hand: 0, status: 'out_of_stock', location_id: 'addis' },
      { id: 4, name: 'Ivory Netela Base Cloth', unit: 'meters', on_hand: 120, status: 'in_stock', location_id: 'addis' },
      { id: 5, name: 'Luxury Gift Boxes', unit: 'pcs', on_hand: 32, status: 'in_stock', location_id: 'addis' },
      { id: 6, name: 'Organic Ethiopian Cotton', unit: 'bolts', on_hand: 22, status: 'in_stock', location_id: 'mekelle' },
      { id: 7, name: '24K Gold Leaf Thread', unit: 'spools', on_hand: 8, status: 'in_stock', location_id: 'mekelle' },
      { id: 8, name: 'Ivory Netela Base Cloth', unit: 'meters', on_hand: 65, status: 'in_stock', location_id: 'mekelle' },
      { id: 9, name: 'Luxury Gift Boxes', unit: 'pcs', on_hand: 14, status: 'in_stock', location_id: 'mekelle' }
    ],

    distributions: [
      { id: 1, date: 'Aug 24', item_name: 'Organic Ethiopian Cotton', quantity: 2, recipient_name: 'Tigist B.', notes: 'MAG-00260', by: 'Admin User', location_id: 'addis' },
      { id: 2, date: 'Aug 23', item_name: '24K Gold Leaf Thread', quantity: 1, recipient_name: 'Solomon T.', notes: '', by: 'Admin User', location_id: 'addis' },
      { id: 3, date: 'Aug 22', item_name: 'Luxury Gift Boxes', quantity: 5, recipient_name: 'Master Kassahun', notes: 'Dispatch prep', by: 'Admin User', location_id: 'addis' },
      { id: 4, date: 'Aug 20', item_name: 'Ivory Netela Base Cloth', quantity: 8, recipient_name: 'Elena M.', notes: '', by: 'Admin User', location_id: 'addis' },
      { id: 5, date: 'Aug 18', item_name: 'Organic Ethiopian Cotton', quantity: 1, recipient_name: 'Helina W.', notes: 'Sample', by: 'Admin User', location_id: 'mekelle' },
      { id: 6, date: 'Aug 17', item_name: '24K Gold Leaf Thread', quantity: 2, recipient_name: 'Meron A.', notes: 'MAG-00272', by: 'Admin User', location_id: 'mekelle' }
    ],

    staffRecipients: [
      { id: 2, name: 'Tigist B.', role_label: 'Tailor', location_id: 'addis' },
      { id: 3, name: 'Elena M.', role_label: 'Tailor', location_id: 'addis' },
      { id: 4, name: 'Solomon T.', role_label: 'Embroiderer', location_id: 'addis' },
      { id: 5, name: 'Helina W.', role_label: 'Embroiderer', location_id: 'mekelle' },
      { id: 6, name: 'Master Kassahun', role_label: 'Fert', location_id: 'addis' },
      { id: 9, name: 'Meron A.', role_label: 'Tailor', location_id: 'mekelle' }
    ],

    reportTypes: [
      { value: 'orders', label: 'Orders' },
      { value: 'revenue', label: 'Revenue' },
      { value: 'inventory', label: 'Inventory' },
      { value: 'collections', label: 'Collections' }
    ],

    reportData: {
      orders: {
        summary: { total_orders: 8, total_value: 104400, total_remaining: 18250 },
        statusCounts: [
          { label: 'Pending', count: 2 }, { label: 'Quoted', count: 1 },
          { label: 'Approved', count: 2 }, { label: 'In Production', count: 1 },
          { label: 'Completed', count: 1 }, { label: 'Rejected', count: 1 }
        ],
        headers: ['Order', 'Customer', 'Type', 'Status', 'Total'],
        preview: [
          ['MAG-00290', 'Helina Wolde', 'Custom', 'Pending', '—'],
          ['MAG-00288', 'Dawit Kassa', 'Ready-made', 'Pending', '6,800 ETB'],
          ['MAG-00272', 'Yonas Gebremedhin', 'Informal', 'In Production', '11,500 ETB'],
          ['MAG-00260', 'Abebech Tadesse', 'Custom', 'Approved', '18,500 ETB'],
          ['MAG-00245', 'Sara Mekonnen', 'Custom', 'Inspection', '16,500 ETB']
        ]
      },
      revenue: {
        summary: { total_revenue: 86150, ready_made_revenue: 23200, custom_revenue: 62950, total_remaining_outstanding: 18250 },
        statusCounts: [],
        headers: ['Period', 'Ready-made', 'Custom', 'Total'],
        preview: [
          ['This week', '6,800 ETB', '18,500 ETB', '25,300 ETB'],
          ['This month', '23,200 ETB', '62,950 ETB', '86,150 ETB']
        ]
      },
      inventory: {
        summary: { item_types: 5, zero_stock: 1, low_stock: 0 },
        statusCounts: [],
        headers: ['Item', 'Unit', 'On hand', 'Status'],
        preview: [
          ['Organic Ethiopian Cotton', 'bolts', 45, 'In stock'],
          ['24K Gold Leaf Thread', 'spools', 18, 'In stock'],
          ['Crimson Silk Embroidery', 'spools', 0, 'Out of stock']
        ]
      },
      collections: {
        summary: { total_collections: 6, listed: 5, catalog_value: 90500 },
        statusCounts: [],
        headers: ['Name', 'Category', 'Price', 'Status'],
        preview: [
          ['Imperial Menesegene Kemis', 'Women', '18,500 ETB', 'Available'],
          ['Heavy Traditional Gabi', 'Men', '11,500 ETB', 'Available'],
          ['Gonderian Diamond Kemis', 'Women', '21,000 ETB', 'Unavailable']
        ]
      }
    },

    measurementSchemas: {
      female: [
        { key: 'bust', label: 'Bust' }, { key: 'waist', label: 'Waist' }, { key: 'hips', label: 'Hips' },
        { key: 'shoulder', label: 'Shoulder' }, { key: 'sleeve', label: 'Sleeve' }, { key: 'dress_length', label: 'Dress length' },
        { key: 'neck', label: 'Neck' }, { key: 'across_back', label: 'Across back' }, { key: 'armhole', label: 'Armhole' },
        { key: 'skirt_length', label: 'Skirt length' }, { key: 'chest_height', label: 'Chest height' },
        { key: 'waist_to_hip', label: 'Waist to hip' }, { key: 'sleeve_width', label: 'Sleeve width' }
      ],
      male: [
        { key: 'chest', label: 'Chest' }, { key: 'waist', label: 'Waist' }, { key: 'shoulder', label: 'Shoulder' },
        { key: 'sleeve', label: 'Sleeve' }, { key: 'neck', label: 'Neck' }, { key: 'length', label: 'Length' },
        { key: 'hip', label: 'Hip' }, { key: 'thigh', label: 'Thigh' }
      ]
    },

    workflowOptions: [
      { value: 'tailor', label: 'Tailor only' },
      { value: 'embroider', label: 'Embroider only' },
      { value: 'fert', label: 'Fert only' },
      { value: 'embroider_fert', label: 'Embroider → Fert' },
      { value: 'full', label: 'Tailor → Embroider → Fert' }
    ],

    categoryOptions: [
      { value: 'all', label: 'All' },
      { value: 'women', label: 'Women' },
      { value: 'men', label: 'Men' },
      { value: 'kids', label: 'Kids' }
    ],

    roleOptions: [
      { value: 'admin', label: 'Admin' },
      { value: 'tailor', label: 'Tailor' },
      { value: 'embroider', label: 'Embroiderer' },
      { value: 'fert', label: 'Fert' },
      { value: 'inspector', label: 'Inspector' }
    ],

    locationOptions: [
      { value: 'addis', label: 'Addis Ababa Atelier' },
      { value: 'mekelle', label: 'Mekelle Boutique' }
    ],

    tailorOptions: [
      { value: 'tigist', label: 'Tigist B.' },
      { value: 'elena', label: 'Elena M.' }
    ],
    embroiderOptions: [
      { value: 'solomon', label: 'Solomon T.' },
      { value: 'helina', label: 'Helina W.' }
    ],
    fertOptions: [
      { value: 'kassahun', label: 'Master Kassahun' },
      { value: 'haile', label: 'Master Haile' }
    ]
  };
})();
