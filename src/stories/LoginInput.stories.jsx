import LoginInput from '../components/LoginInput';

export default {
  title: 'Components/LoginInput',
  component: LoginInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Form input untuk login pengguna menggunakan email dan password.',
      },
    },
  },
  argTypes: {
    onLogin: {
      description: 'Callback function yang dipanggil saat form login disubmit',
      action: 'logged in',
    },
  },
};

export const Default = {
  args: {
    onLogin: () => {},
  },
};
