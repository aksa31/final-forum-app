import CommentInput from '../components/CommentInput';

export default {
  title: 'Components/CommentInput',
  component: CommentInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Form input untuk menambahkan komentar baru pada detail thread.',
      },
    },
  },
  argTypes: {
    onCreateComment: {
      description: 'Callback function yang dipanggil saat komentar baru dikirim',
      action: 'comment created',
    },
  },
};

export const Default = {
  args: {
    onCreateComment: () => {},
  },
};
