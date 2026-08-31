/* Workshop portals — pipeline: tailor → designer → embroider → fert → tailor → inspection */
window.WorkshopMock = (function () {
  const IMG = {
    kemis: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-PyaAmnOAnH9vtnDmjDWupowURb9496MeyTy6H-IUNJz4ClxWHczuFuEbuBptghgqmuIlg1FtTxK0jpA8HwSBDMfCF5N5gE8OCIMbD2FzxISEX48W341tlnew3o9Q1R2smZKOeQhmc7-HGE4X5tgacUenybeAo9BO69xRbbAUs-YztkN7t5AZsNzTPBgPhesCo9Ppu0zq6pea-Cv-_lRXrXL8kKQC4uWYsaAj-APRlMINd7gH8shAkw',
    gabi: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9KxJQKC3rVBp4cPNUR-yT0Wd67DKXbecn7SCQbs3Fyecouoa7pROeR38ZaKho1VyXVsaq892_fRmpO3OvEsPN6psdOv-Lbg1SV-TDqX_6ApC99xH5nu1fdFB9_Po5E2AHJxqv_YibcjT29mdtyv_QJ31FtVFiZD8zPxXcRu0qL9K9cW_FD8zj9NXYECK93EUkcw7l3YRgrj4vqffEd1qb80DsONPkucSw-RuB05YNfn1JsoC1E06LoQ',
    netela: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD34UA0XtpoMmaPIUDsApe9Ns2e5m__mw1QvzCHchtvS91542kupYm6sHc8MK0TE1LdL8D9FRp5ZWKJPfwFTZZIIp37QIsNKm_SUCTz3YVnTl4awSnykX9JFhrfQliD1zGvHozXpFwai82By7a3FihW0BvGZJhyxa83Rt6tU2E0Q9KZ1XxNUr0JpvwO9LKZGxZ8Jsbj_iuK73RNJZ5KFt7aeLmkbFoUYNk0zb68LWZYFY2Q4CqrDFmqOQ'
  };

  const users = {
    tailor: { name: 'Tigist B.', role: 'tailor' },
    designer: { name: 'Elena M.', role: 'designer' },
    embroider: { name: 'Solomon T.', role: 'embroider' },
    fert: { name: 'Master Kassahun', role: 'fert' },
    inspector: { name: 'Yonas G.', role: 'inspector' }
  };

  /* current_step: tailor_prep | designer | embroider | fert | tailor_final | inspection | completed */
  const orders = [
    {
      id: 260, order_code: 'MAG-00260', type: 'custom',
      customer_name: 'Abebech Tadesse', customer_phone: '+251 91 102 9384',
      customer_gender_label: 'Female', quantity: 1,
      total_price: 18500, down_payment: 9250, remaining_payment: 9250, is_remaining_paid: false,
      status: 'in_production', status_label: 'In Production',
      scheduled_at_formatted: 'Aug 27, 10:00 AM',
      pattern_name: 'Royal Gold Chevron Leaf',
      notes: 'Royal gold chevron leaf motif on hem.',
      current_step: 'tailor_prep',
      location_id: 'addis',
      tailor: { name: 'Tigist B.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Solomon T.' }, fert: { name: 'Master Kassahun' },
      inspector: { name: 'Yonas G.' },
      collection: { name: 'Imperial Menesegene Kemis', category_label: 'Women', image_url: IMG.kemis },
      design_image_urls: [IMG.kemis],
      measurements: [
        { key: 'bust', label: 'Bust', value: '94 cm' }, { key: 'waist', label: 'Waist', value: '76 cm' },
        { key: 'dress_length', label: 'Dress length', value: '145 cm' }
      ]
    },
    {
      id: 272, order_code: 'MAG-00272', type: 'informal',
      customer_name: 'Yonas Gebremedhin', customer_phone: '+251 92 445 1109',
      customer_gender_label: 'Male', quantity: 1,
      total_price: 11500, down_payment: 5000, remaining_payment: 6500, is_remaining_paid: false,
      status: 'in_production', status_label: 'In Production',
      scheduled_at_formatted: 'Aug 28, 2:30 PM',
      pattern_name: 'Axumite Geometric Border',
      notes: 'Axumite geometric border on gabi.',
      current_step: 'designer',
      location_id: 'mekelle',
      tailor: { name: 'Meron A.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Helina W.' }, fert: { name: 'Master Haile' },
      inspector: { name: 'Yonas G.' },
      collection: { name: 'Heavy Traditional Gabi', category_label: 'Men', image_url: IMG.gabi },
      design_image_urls: [IMG.gabi],
      measurements: [{ key: 'chest', label: 'Chest', value: '108 cm' }, { key: 'length', label: 'Length', value: '110 cm' }]
    },
    {
      id: 281, order_code: 'MAG-00281', type: 'custom',
      customer_name: 'Bethlehem Alemu', customer_phone: '+251 91 330 9942',
      customer_gender_label: 'Female', quantity: 1,
      total_price: 22000, down_payment: 11000, remaining_payment: 11000, is_remaining_paid: false,
      status: 'in_production', status_label: 'In Production',
      scheduled_at_formatted: 'Aug 29, 11:00 AM',
      pattern_name: 'Gonderian Diamond Lattice',
      notes: 'Velvet trim with Gonderian diamond lattice.',
      current_step: 'embroider',
      location_id: 'addis',
      tailor: { name: 'Tigist B.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Solomon T.' }, fert: { name: 'Master Kassahun' },
      inspector: { name: 'Yonas G.' },
      collection: { name: 'Velvet Trim Habesha Kemis', category_label: 'Women', image_url: IMG.kemis },
      design_image_urls: [IMG.kemis, IMG.netela],
      measurements: [{ key: 'bust', label: 'Bust', value: '88 cm' }, { key: 'waist', label: 'Waist', value: '70 cm' }]
    },
    {
      id: 295, order_code: 'MAG-00295', type: 'custom',
      customer_name: 'Helina Wolde', customer_phone: '+251 94 882 3011',
      customer_gender_label: 'Female', quantity: 1,
      total_price: 16800, down_payment: 8400, remaining_payment: 8400, is_remaining_paid: false,
      status: 'in_production', status_label: 'In Production',
      scheduled_at_formatted: 'Sep 2, 9:00 AM',
      pattern_name: 'Pure Imperial Gold Weave',
      notes: 'Steam press, hem finish, and luxury gift box.',
      current_step: 'fert',
      location_id: 'addis',
      tailor: { name: 'Tigist B.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Solomon T.' }, fert: { name: 'Master Kassahun' },
      inspector: { name: 'Yonas G.' },
      collection: { name: 'Royal Gold Leaf Netela', category_label: 'Women', image_url: IMG.netela },
      design_image_urls: [IMG.netela],
      measurements: [{ key: 'width', label: 'Width', value: '120 cm' }]
    },
    {
      id: 298, order_code: 'MAG-00298', type: 'custom',
      customer_name: 'Dawit Kassa', customer_phone: '+251 91 554 2210',
      customer_gender_label: 'Male', quantity: 1,
      total_price: 24500, down_payment: 12250, remaining_payment: 12250, is_remaining_paid: false,
      status: 'in_production', status_label: 'In Production',
      scheduled_at_formatted: 'Sep 1, 4:00 PM',
      pattern_name: 'Lalibela Cross Motif',
      notes: 'Final fitting after fert — Lalibela cross motif suit.',
      current_step: 'tailor_final',
      location_id: 'addis',
      tailor: { name: 'Tigist B.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Solomon T.' }, fert: { name: 'Master Kassahun' },
      inspector: { name: 'Yonas G.' },
      collection: { name: 'Lalibela Cross Tibeb Suit', category_label: 'Men', image_url: IMG.gabi },
      design_image_urls: [IMG.gabi],
      measurements: [{ key: 'chest', label: 'Chest', value: '102 cm' }]
    },
    {
      id: 245, order_code: 'MAG-00245', type: 'custom',
      customer_name: 'Sara Mekonnen', customer_phone: '+251 93 111 2200',
      customer_gender_label: 'Female', quantity: 1,
      total_price: 16500, down_payment: 16500, remaining_payment: 0, is_remaining_paid: true,
      status: 'in_production', status_label: 'In Production',
      scheduled_at_formatted: 'Aug 18, 3:00 PM',
      pattern_name: 'Heirloom Wedding Motif',
      notes: 'Wedding kemis — final QC before dispatch.',
      current_step: 'inspection',
      location_id: 'addis',
      tailor: { name: 'Tigist B.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Solomon T.' }, fert: { name: 'Master Kassahun' },
      inspector: { name: 'Yonas G.' },
      collection: { name: 'Heirloom Wedding Kemis', category_label: 'Women', image_url: IMG.kemis },
      design_image_urls: [IMG.kemis],
      measurements: [{ key: 'bust', label: 'Bust', value: '90 cm' }]
    },
    {
      id: 230, order_code: 'MAG-00230', type: 'ready_made',
      customer_name: 'Kidist Hailu', customer_phone: '+251 91 777 8899',
      customer_gender_label: 'Female', quantity: 2,
      total_price: 16400, down_payment: 16400, remaining_payment: 0, is_remaining_paid: true,
      status: 'completed', status_label: 'Completed',
      scheduled_at_formatted: 'Aug 10',
      pattern_name: 'Mini Axumite Border',
      notes: 'Children heirloom set — delivered.',
      current_step: 'completed',
      location_id: 'mekelle',
      tailor: { name: 'Meron A.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Helina W.' }, fert: { name: 'Master Haile' },
      inspector: { name: 'Yonas G.' },
      collection: { name: "Children's Heirloom Set", category_label: 'Kids', image_url: IMG.netela },
      design_image_urls: [IMG.netela],
      measurements: []
    },
    {
      id: 290, order_code: 'MAG-00290', type: 'custom',
      customer_name: 'Mulugeta Assefa', customer_phone: '+251 92 333 4455',
      customer_gender_label: 'Male', quantity: 1,
      total_price: 19000, down_payment: 9500, remaining_payment: 9500, is_remaining_paid: false,
      status: 'in_production', status_label: 'In Production',
      scheduled_at_formatted: 'Sep 3, 11:00 AM',
      pattern_name: 'Lalibela Cross Motif',
      notes: 'Awaiting pattern approval sketch v2.',
      current_step: 'designer',
      location_id: 'mekelle',
      tailor: { name: 'Meron A.' }, designer: { name: 'Elena M.' },
      embroider: { name: 'Helina W.' }, fert: { name: 'Master Haile' },
      inspector: { name: 'Yonas G.' },
      collection: { name: 'Bespoke Tibeb Suit', category_label: 'Men', image_url: IMG.gabi },
      design_image_urls: [IMG.gabi],
      measurements: [{ key: 'chest', label: 'Chest', value: '104 cm' }]
    }
  ];

  const distributions = [
    { id: 1, date: 'Aug 24', item: 'Organic Ethiopian Cotton', quantity: 2, notes: 'MAG-00260' },
    { id: 2, date: 'Aug 23', item: '24K Gold Leaf Thread', quantity: 1, notes: 'MAG-00272' },
    { id: 3, date: 'Aug 20', item: 'Ivory Netela Base Cloth', quantity: 8, notes: '' }
  ];

  const payments = [
    { id: 1, amount: 4500, paid_at: 'Aug 20, 2026', notes: 'August piecework', recorded_by: 'Admin' },
    { id: 2, amount: 3800, paid_at: 'Aug 18, 2026', notes: 'Gold leaf orders', recorded_by: 'Admin' }
  ];

  const motifs = [
    { name: 'Royal Gold Chevron Leaf', category: 'Women Kemis' },
    { name: 'Gonderian Diamond Lattice', category: 'Women Kemis' },
    { name: 'Lalibela Cross Motif', category: 'Men Suit' },
    { name: 'Axumite Geometric Border', category: 'Gabi' },
    { name: 'Mini Axumite Border', category: 'Kids' }
  ];

  return { IMG, users, orders, distributions, payments, motifs };
})();
