import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation Menu */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">TailwindTutorial</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#intro" className="text-gray-700 hover:text-indigo-600 transition">Introduction</a>
              <a href="#setup" className="text-gray-700 hover:text-indigo-600 transition">Setup</a>
              <a href="#utilities" className="text-gray-700 hover:text-indigo-600 transition">Utilities</a>
              <a href="#examples" className="text-gray-700 hover:text-indigo-600 transition">Examples</a>
              <a href="#resources" className="text-gray-700 hover:text-indigo-600 transition">Resources</a>
            </div>
            <button className="md:hidden">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            Master Tailwind CSS: A Complete Guide
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Learn how to build modern, responsive websites faster with Tailwind CSS - the utility-first CSS framework that's changing how developers style the web.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#setup" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition transform hover:-translate-y-1">
              Start Learning
            </a>
            <a href="#examples" className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-bold py-3 px-6 rounded-lg transition">
              View Examples
            </a>
          </div>
        </div>

        {/* Introduction Section */}
        <section id="intro" className="mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">What is Tailwind CSS?</h2>
            </div>
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                Tailwind CSS is a utility-first CSS framework that allows you to build custom designs directly in your HTML. Unlike traditional frameworks like Bootstrap, Tailwind doesn't have pre-designed components. Instead, it provides low-level utility classes that let you build completely custom designs without ever leaving your HTML.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-100">
                  <h3 className="font-bold text-xl mb-3 text-blue-700">Utility-First</h3>
                  <p className="text-gray-600">Build any design with small, single-purpose classes that can be combined to create any layout.</p>
                </div>
                <div className="bg-gradient-to-br from-green-50 to-teal-50 p-6 rounded-lg border border-green-100">
                  <h3 className="font-bold text-xl mb-3 text-green-700">Responsive by Default</h3>
                  <p className="text-gray-600">Every utility class is available at different breakpoints, making responsive design simple.</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-100">
                  <h3 className="font-bold text-xl mb-3 text-purple-700">Highly Customizable</h3>
                  <p className="text-gray-600">Extend and customize Tailwind with your own design tokens through a simple configuration file.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Setup Guide Section */}
        <section id="setup" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Getting Started</h2>
          <div className="bg-gray-900 rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gray-800 px-6 py-3">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                <span className="text-gray-300 ml-4">terminal</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-4">Step 1: Installation</h3>
              <div className="space-y-4">
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-green-400 font-mono">npm install -D tailwindcss</p>
                  <p className="text-gray-400 text-sm mt-1">Install Tailwind CSS via npm</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-green-400 font-mono">npx tailwindcss init</p>
                  <p className="text-gray-400 text-sm mt-1">Generate your configuration file</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4">
                  <p className="text-green-400 font-mono">
                    @tailwind base;<br />
                    @tailwind components;<br />
                    @tailwind utilities;
                  </p>
                  <p className="text-gray-400 text-sm mt-1">Add these directives to your CSS</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Utility Classes Section */}
        <section id="utilities" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Core Utility Classes</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-blue-700">Spacing Utilities</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">p-4</code>
                  <span className="text-gray-600">Padding: 1rem</span>
                </div>
                <div className="flex items-center justify-between">
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">m-6</code>
                  <span className="text-gray-600">Margin: 1.5rem</span>
                </div>
                <div className="flex items-center justify-between">
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">space-x-4</code>
                  <span className="text-gray-600">Horizontal space between children</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-700">Color Utilities</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-blue-500 mr-3"></div>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">bg-blue-500</code>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-green-500 mr-3"></div>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">text-green-700</code>
                </div>
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mr-3"></div>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">from-purple-500 to-pink-500</code>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Examples Section */}
        <section id="examples" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Practical Examples</h2>
          
          {/* Example 1: Responsive Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <h3 className="text-2xl font-bold mb-4">Example 1: Responsive Card Component</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-lg">HTML with Tailwind Classes</h4>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-sm">
{`<div class="max-w-sm rounded-xl 
    shadow-lg overflow-hidden 
    bg-white">
  <div class="p-6">
    <h3 class="text-xl font-bold 
        text-gray-900 mb-2">
      Card Title
    </h3>
    <p class="text-gray-600 mb-4">
      A responsive card built with 
      Tailwind utilities.
    </p>
    <button class="bg-blue-600 hover:bg-blue-700 
        text-white px-4 py-2 rounded-lg 
        transition-colors">
      Learn More
    </button>
  </div>
</div>`}
                  </pre>
                </div>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-4">Live Preview</h4>
                <div className="max-w-sm rounded-xl shadow-lg overflow-hidden bg-white border border-gray-200">
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Card Title</h3>
                    <p className="text-gray-600 mb-4">A responsive card built with Tailwind utilities.</p>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Example 2: Responsive Grid */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-4">Example 2: Responsive Grid Layout</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-100 p-4 rounded-lg text-center">
                <p className="font-bold">Mobile: 1 column</p>
              </div>
              <div className="bg-green-100 p-4 rounded-lg text-center">
                <p className="font-bold">Tablet: 2 columns</p>
              </div>
              <div className="bg-purple-100 p-4 rounded-lg text-center">
                <p className="font-bold">Desktop: 4 columns</p>
              </div>
              <div className="bg-pink-100 p-4 rounded-lg text-center">
                <p className="font-bold">Fully Responsive</p>
              </div>
            </div>
            <div className="mt-6 bg-gray-100 p-4 rounded-lg">
              <code className="text-sm">grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4</code>
            </div>
          </div>
        </section>

        {/* Quick Tips Section */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-8 text-white">
            <h2 className="text-3xl font-bold mb-6">Pro Tips & Best Practices</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-3">Use @apply for Repeating Patterns</h3>
                <p className="opacity-90">Extract repeated utility combinations into CSS classes using @apply directive.</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-3">Leverage JIT Mode</h3>
                <p className="opacity-90">Enable Just-In-Time mode for faster builds and arbitrary value support.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <section id="resources" className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Learning Resources</h2>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="grid md:grid-cols-3 gap-6">
              <a href="https://tailwindcss.com/docs" className="group">
                <div className="border border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition-colors group-hover:shadow-md">
                  <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg mb-2">Official Documentation</h3>
                  <p className="text-gray-600 text-sm">Comprehensive guide and API reference</p>
                </div>
              </a>
              
              <a href="https://tailwindui.com" className="group">
                <div className="border border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition-colors group-hover:shadow-md">
                  <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg mb-2">Tailwind UI</h3>
                  <p className="text-gray-600 text-sm">Professional component library</p>
                </div>
              </a>
              
              <a href="https://play.tailwindcss.com" className="group">
                <div className="border border-gray-200 rounded-lg p-6 hover:border-indigo-500 transition-colors group-hover:shadow-md">
                  <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg mb-2">Playground</h3>
                  <p className="text-gray-600 text-sm">Interactive online editor</p>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Build Amazing UIs?</h2>
          <p className="text-xl mb-8 opacity-90">Start using Tailwind CSS in your next project today!</p>
          <div className="flex justify-center gap-4">
            <a href="https://tailwindcss.com/docs/installation" className="bg-white text-indigo-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition transform hover:scale-105">
              Get Started
            </a>
            <a href="https://github.com/tailwindlabs/tailwindcss" className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-3 px-8 rounded-lg transition">
              View on GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">TailwindTutorial</h3>
              <p className="text-gray-400">Learn how to build modern websites with Tailwind CSS.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#intro" className="text-gray-400 hover:text-white transition">Introduction</a></li>
                <li><a href="#setup" className="text-gray-400 hover:text-white transition">Setup Guide</a></li>
                <li><a href="#examples" className="text-gray-400 hover:text-white transition">Examples</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <p className="text-gray-400">Built with ❤️ using Next.js & Tailwind CSS</p>
              <p className="text-sm text-gray-500 mt-4">For educational purposes only</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>© {new Date().getFullYear()} Tailwind CSS Tutorial Blog. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}