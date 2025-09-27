import SnakeGame from '@/components/SnakeGame';
import { MadeWithApplaa } from '@/components/made-with-applaa';

const SnakePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
      <SnakeGame />
      <MadeWithApplaa />
    </div>
  );
};

export default SnakePage;