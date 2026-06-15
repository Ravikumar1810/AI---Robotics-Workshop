import { Bot, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-teal-700 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Bot className="h-7 w-7 text-orange-300" />
              <h3 className="text-2xl font-bold">
                AI & Robotics Workshop
              </h3>
            </div>

            <p className="mt-4 text-sm leading-7 text-teal-100">
              Inspiring the next generation of innovators through
              interactive learning, hands-on projects, and exciting
              AI & Robotics experiences.
            </p>
          </div>

          {/* Quick Info */}
          <div>
            <h4 className="text-lg font-semibold">Workshop Info</h4>

            <ul className="mt-4 space-y-2 text-teal-100">
              <li>👦 Age: 8–14 Years</li>
              <li>📅 Duration: 4 Weeks</li>
              <li>💻 Mode: Online</li>
              <li>💰 Fee: ₹2,999</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold">Contact</h4>

            <div className="mt-4 space-y-3 text-teal-100">
              <div className="flex items-center gap-2">
                <Mail size={18} />
                <span>hello@aiworkshop.demo</span>
              </div>

              <div className="flex items-center gap-2">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-teal-600 pt-6 text-center text-sm text-teal-100">
          © 2026 AI & Robotics Summer Workshop. Built with ❤️ using
          React, TypeScript, Tailwind CSS, and Express.js.
        </div>
      </div>
    </footer>
  );
};

export default Footer;