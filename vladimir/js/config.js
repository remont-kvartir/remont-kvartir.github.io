window.SITE_CONFIG = {
  niche: 'remont',
  variant: 'v7',
  brand: 'ТёплыйДом',
  city: 'Владимир',
  siteUrl: 'https://remont-kvartir.github.io/vladimir/',
  metrikaId: 116422836,

  phone: '',
  max: '',
  forms: {
    provider: 'web3forms',
    accessKey: 'bfdf3dcf-58cd-4cc4-ac06-97e7795321ee'
  },
  web3formsKey: 'bfdf3dcf-58cd-4cc4-ac06-97e7795321ee',
  formEndpoint: '',

  wheel: {
    enabled: true,
    title: 'Колесо удачи: заберите скидку на ремонт',
    subtitle: 'Крутите и узнайте свою скидку на ремонт квартиры.',
    showAfterMs: 10000,
    scrollPercent: 50,
    exitIntent: true,
    cooldownDays: 7,
    couponTtlMinutes: 5,
    couponPrefix: 'TEPLO',
    colors: ['#96702f', '#6f5220'],
    labelColor: '#fffdf7',
    ringColor: '#38301f',
    hubColor: '#ffffff',
    hubTextColor: '#6f5220',
    prizes: [
      { label: '5%', value: 5 },
      { label: '10%', value: 10 },
      { label: '7%', value: 7 },
      { label: '8%', value: 8 },
      { label: '10%', value: 10 },
      { label: '10%', value: 10 }
    ]
  }
};
