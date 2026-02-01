export const STAY_CONNECTED_SECTION = {
  title: 'Stay Connected Anytime, Anywhere',
};

export const BUY_AIRTIME_CARD = {
  title: 'Buy Airtime',
  description: 'Buy Airtel, Glo, MTN and 9Mobile airtime directly from your Squad account.',
  networks: [
    { name: 'Airtel', color: 'bg-red-600' },
    { name: '9 mobile', color: 'bg-green-600' },
    { name: 'MTN', color: 'bg-yellow-400' },
    { name: 'glo', color: 'bg-green-500' },
  ],
  successCard: {
    status: 'Purchase successful',
    amount: '₦ 100.00',
    cashbackNote: 'Airtime purchase was successful and you got a cash back of 2 naira on this transaction.',
  },
};

export const BUY_DATA_CARD = {
  title: 'Buy Data',
  description: 'Buy internet data and subscribe to any data plans of your choice easily on Squad.',
  selectedProvider: 'glo',
  providers: [
    { name: 'glo', color: 'bg-green-500', selected: true },
    { name: 'airtel', color: 'bg-red-600', selected: false },
    { name: '9 mobile', color: 'bg-green-600', selected: false },
    { name: 'MTN', color: 'bg-yellow-400', selected: false },
  ],
  phonePlaceholder: 'Add 11 digits number',
  dataPlanPlaceholder: 'Select---',
};

export const ENJOY_CASHBACK_CARD = {
  title: 'Enjoy Cashback',
  description: 'Enjoy cashback when you buy airtime and data on Squad.',
  transaction: {
    networkProvider: 'MTN',
    recipientPhone: '08099781234',
    dataPlan: '5GB Weekly Plan- 1,500',
    amount: 'NGN 2000.00',
  },
  cashbackMessage: 'You have been given a cashback of ₦20',
};
