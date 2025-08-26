import { moduleMetadata, Meta, StoryObj } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { Badge } from './badge';

const meta: Meta<Badge> = {
  title: 'modules/student/Components/Badge',
  component: Badge,
  decorators: [
    moduleMetadata({
      declarations: [Badge],
      imports: [CommonModule],
    }),
  ],
  argTypes: {
    text: { control: 'text' },
    color: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<Badge>;

export const Primary: Story = {
  args: {
    text: 'Novo',
    color: 'primary',
    
  },

  };

  export const Danger: Story = {
  args: {
    text: 'Alerta',
    color: 'danger',
    
  },
};

 export const Success: Story = {
  args: {
    text: 'Concluído',
    color: 'success',
    
  },
};

