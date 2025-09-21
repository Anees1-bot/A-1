import Head from 'next/head';
import Link from 'next/link';
import { FiMessageSquare, FiUsers, FiTrendingUp, FiZap } from 'react-icons/fi';

export default function Home() {
  return (
    <>
      <Head>
        <title>Community AI Forum - WMA Hackathon</title>
        <meta name="description" content="A modern community forum with AI-powered features" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <h1 className="text-2xl font-bold text-primary-600">
                    🤖 Community AI Forum
                  </h1>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/auth/login" className="btn-outline">
                  Sign In
                </Link>
                <Link href="/auth/register" className="btn-primary">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
              <span className="block">Welcome to the</span>
              <span className="block text-primary-600">Community AI Forum</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              A modern community platform powered by AI. Share ideas, engage in discussions, 
              and build your reputation in our gamified forum experience.
            </p>
            <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
              <div className="rounded-md shadow">
                <Link href="/auth/register" className="btn-primary btn-lg w-full sm:w-auto">
                  Join the Community
                </Link>
              </div>
              <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                <Link href="/feed" className="btn-outline btn-lg w-full sm:w-auto">
                  Explore Posts
                </Link>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-20">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div className="card text-center">
                <div className="card-body">
                  <div className="flex justify-center">
                    <FiMessageSquare className="h-12 w-12 text-primary-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">
                    Rich Discussions
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Create posts, comment, and engage with the community through meaningful discussions.
                  </p>
                </div>
              </div>

              <div className="card text-center">
                <div className="card-body">
                  <div className="flex justify-center">
                    <FiTrendingUp className="h-12 w-12 text-success-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">
                    Voting System
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Upvote and downvote posts and comments to surface the best content.
                  </p>
                </div>
              </div>

              <div className="card text-center">
                <div className="card-body">
                  <div className="flex justify-center">
                    <FiUsers className="h-12 w-12 text-warning-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">
                    Reputation System
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Build your reputation through quality contributions and community engagement.
                  </p>
                </div>
              </div>

              <div className="card text-center">
                <div className="card-body">
                  <div className="flex justify-center">
                    <FiZap className="h-12 w-12 text-secondary-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-medium text-gray-900">
                    AI-Powered
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Get AI-generated summaries and draft assistance for better content creation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-8">
              <div className="text-center">
                <h2 className="text-3xl font-extrabold text-gray-900">
                  Built for the WMA Hackathon
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                  A showcase of modern web development with React, Node.js, and AI integration
                </p>
              </div>
              <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-600">🚀</div>
                  <div className="mt-2 text-sm font-medium text-gray-900">Modern Stack</div>
                  <div className="text-sm text-gray-500">React, Node.js, MongoDB</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success-600">⚡</div>
                  <div className="mt-2 text-sm font-medium text-gray-900">Fast & Responsive</div>
                  <div className="text-sm text-gray-500">Optimized for all devices</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-warning-600">🤖</div>
                  <div className="mt-2 text-sm font-medium text-gray-900">AI Integration</div>
                  <div className="text-sm text-gray-500">Smart features powered by AI</div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-sm text-gray-500">
              <p>© 2024 Community AI Forum - Built with ❤️ for the WMA Hackathon</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
