import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Welcome to FlashyCardy</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Your AI-powered flashcard learning companion
          </p>
        </div>

        <SignedOut>
          <div className="text-center">
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-4">Get Started</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Sign up or sign in to start creating and studying your flashcards with AI assistance.
              </p>
              <div className="flex justify-center gap-4">
                <div className="text-sm text-gray-500">
                  Use the Sign In or Sign Up buttons in the header above
                </div>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">AI-Powered</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Let AI help you create better flashcards and optimize your learning
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Smart Study</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Adaptive learning algorithms to maximize retention
                </p>
              </div>
              <div className="p-6 border rounded-lg">
                <h3 className="font-semibold mb-2">Track Progress</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Monitor your learning progress with detailed analytics
                </p>
              </div>
            </div>
          </div>
        </SignedOut>

        <SignedIn>
          <div className="text-center">
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold text-green-800 dark:text-green-300 mb-4">
                Welcome back!
              </h2>
              <p className="text-green-700 dark:text-green-400 mb-6">
                You're successfully authenticated with Clerk. Ready to start learning?
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
                <h3 className="font-semibold mb-2">Create Flashcards</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Start creating your first set of flashcards
                </p>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Get Started
                </Button>
              </div>
              <div className="p-6 border rounded-lg hover:shadow-lg transition-shadow">
                <h3 className="font-semibold mb-2">Study Session</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Review your existing flashcard decks
                </p>
                <Button className="bg-green-600 hover:bg-green-700">
                  Start Studying
                </Button>
              </div>
            </div>
          </div>
        </SignedIn>
      </div>
    </div>
  );
}
