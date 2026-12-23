import RegisterInput from '../components/RegisterInput';

export default {
  title: 'Components/RegisterInput',
  component: RegisterInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Form input untuk pendaftaran pengguna baru (username, email, dan password).',
      },
    },
  },
  argTypes: {
    onRegister: {
      description: 'Callback function yang dipanggil saat tombol Register diklik',
      action: 'registered',
    },
  },
};

export const Default = {
  args: {
    onRegister: () => {},
  },
};
