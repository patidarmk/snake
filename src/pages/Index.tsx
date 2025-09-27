import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Gamepad2, Trophy, RotateCcw } from 'lucide-react';
import { MadeWithApplaa } from '@/components/made-with-applaa';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex flex-col">
      <div className="flex-grow container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Classic Snake Game
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the nostalgic arcade classic with a modern twist. Control the snake, eat food, and grow as long as possible!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-white/80 backdrop-blur-sm shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-bold text-gray-800">How to Play</CardTitle>
              <CardDescription>Simple rules, endless fun!</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-4">
                <div className="bg-indigo-100 p-3 rounded-full mb-4">
                  <Gamepad2 className="text-indigo-600" size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Controls</h3>
                <p className="text-gray-600">
                  Use arrow keys or on-screen buttons to control the snake's direction.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center p-4">
                <div className="bg-green-100 p-3 rounded-full mb-4">
                  <Trophy className="text-green-600" size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Scoring</h3>
                <p className="text-gray-600">
                  Eat the red food to grow longer and earn 10 points for each piece.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center p-4">
                <div className="bg-red-100 p-3 rounded-full mb-4">
                  <RotateCcw className="text-red-600" size={24} />
                </div>
                <h3 className="font-semibold text-lg mb-2">Game Over</h3>
                <p className="text-gray-600">
                  Avoid walls and don't collide with your own body. Game ends on collision.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-10">
            <Link to="/snake">
              <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                Play Snake Game Now
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <MadeWithApplaa />
    </div>
  );
};

export default Index;