/* Magnet Tibeb — shared location catalog (UI mock) */
window.MtLocations = (function () {
  const ALL = 'all';

  const locations = [
    {
      id: 'addis',
      name: 'Addis Ababa Atelier',
      shortName: 'Addis',
      city: 'Addis Ababa',
      address: 'Bole Medhaniallem, House #402',
      phone: '+251 91 100 0001',
      email: 'addis@magnettibeb.com',
      hours: 'Mon–Sat 9:00 AM – 7:00 PM',
      mapUrl: '#',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhwNLdZFNWORkWKRrIMhvygHTIi4VtcxfBJRcu9rVJ446AKyMGq4tbSxcIK41xfJgqLxorlmYfWurB2TbYMeih4uOKnURy5es9xM-GMi8KGQISix-4ICsNU8avw-Vldc-TQVPcLCBKCca76hoXFEXsnZaVC3yza3BdqIw4Z3ApiaXSxkxxTRH3oIMtxlECDXdGg8M9JOr5ScT_c2w7pHFNVnvW2pf25n2vywfD55cRrxDZPcxCGa44Dg'
    },
    {
      id: 'mekelle',
      name: 'Mekelle Boutique',
      shortName: 'Mekelle',
      city: 'Mekelle',
      address: 'Hawelti, Kebele 15, Near Martyrs\' Memorial',
      phone: '+251 91 300 0003',
      email: 'mekelle@magnettibeb.com',
      hours: 'Mon–Sat 8:30 AM – 6:30 PM',
      mapUrl: '#',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9KxJQKC3rVBp4cPNUR-yT0Wd67DKXbecn7SCQbs3Fyecouoa7pROeR38ZaKho1VyXVsaq892_fRmpO3OvEsPN6psdOv-Lbg1SV-TDqX_6ApC99xH5nu1fdFB9_Po5E2AHJxqv_YibcjT29mdtyv_QJ31FtVFiZD8zPxXcRu0qL9K9cW_FD8zj9NXYECK93EUkcw7l3YRgrj4vqffEd1qb80DsONPkucSw-RuB05YNfn1JsoC1E06LoQ'
    }
  ];

  function get(id) {
    if (id === 'bahir_dar') return get('mekelle');
    return locations.find((l) => l.id === id) || null;
  }

  function label(id) {
    if (id === 'bahir_dar') return 'Mekelle';
    const l = get(id);
    return l ? l.shortName : (id || '—');
  }

  function optionsHtml(selected, includeAll) {
    const sel = selected === 'bahir_dar' ? 'mekelle' : selected;
    let html = '';
    if (includeAll) {
      html += `<option value="${ALL}"${sel === ALL ? ' selected' : ''}>All locations</option>`;
    }
    locations.forEach((l) => {
      html += `<option value="${l.id}"${sel === l.id ? ' selected' : ''}>${l.name}</option>`;
    });
    return html;
  }

  return { ALL, locations, get, label, optionsHtml };
})();
