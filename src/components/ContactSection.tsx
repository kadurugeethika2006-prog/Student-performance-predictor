/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Send, Github, Linkedin, Twitter, Globe, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      if (!response.ok) {
        throw new Error('Contact submission failed.');
      }

      const data = await response.json();
      setSuccessMsg(data.message || 'Your message has been sent successfully!');
      
      // Clear fields
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      console.error(err);
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Overview Block */}
      <div className="text-center mb-12">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-blue-900">
          Get in Touch
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Have queries about the predictive modeling algorithm or integration? Drop us a line.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-12 items-stretch">
        {/* Contact info cards */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs md:col-span-5 flex flex-col justify-between">
          <div>
            <h3 className="font-sans text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600" />
              <span>EduPredict Contact Desk</span>
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed font-sans mb-6">
              Our educational consulting and technical development desk is active 24/7 to solve institutional deployment questions, custom database connections, and model tuning.
            </p>

            <div className="space-y-4 text-xs font-sans text-gray-600">
              <div className="flex items-center space-x-3 rounded-xl border border-blue-50 bg-blue-50/20 p-3">
                <Mail className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <span>support@edupredict-academic.edu</span>
              </div>
              <div className="flex items-center space-x-3 rounded-xl border border-blue-50 bg-blue-50/20 p-3">
                <Globe className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <span>www.edupredict-predictor.com</span>
              </div>
            </div>
          </div>

          {/* Social icons */}
          <div className="pt-8 border-t border-gray-100 mt-6 md:mt-0">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-3">Connect with us</p>
            <div className="flex space-x-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                <Github className="h-4.5 w-4.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                <Twitter className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-blue-50 bg-white p-6 shadow-xs md:col-span-7 relative">
          <AnimatePresence>
            {successMsg && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute inset-0 z-10 rounded-2xl bg-emerald-50/95 flex flex-col items-center justify-center p-6 text-center border border-emerald-100 backdrop-blur-xs"
              >
                <CheckCircle2 className="h-12 w-12 text-emerald-600 mb-4" />
                <h4 className="font-sans text-base font-bold text-emerald-900">Message Received!</h4>
                <p className="text-xs text-emerald-800 leading-relaxed mt-2 max-w-sm">{successMsg}</p>
                <button
                  onClick={() => setSuccessMsg(null)}
                  className="mt-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <h3 className="font-sans text-lg font-bold text-blue-900 mb-6 flex items-center gap-2">
            <Mail className="h-5 w-5 text-blue-600" />
            <span>Send Academic Inquiry</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Your Name</label>
              <input
                type="text"
                required
                placeholder="E.g. Dr. Arthur Pendelton"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Email Address</label>
              <input
                type="email"
                required
                placeholder="E.g. arthur@academy.org"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Message Content</label>
              <textarea
                required
                rows={4}
                placeholder="Write your request details here..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-xs outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-3 text-xs font-bold text-white shadow-md shadow-blue-500/10 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Submit Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
