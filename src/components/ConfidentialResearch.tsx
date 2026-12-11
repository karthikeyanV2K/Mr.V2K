import { motion } from 'framer-motion';
import { Lock, FileCheck } from 'lucide-react';

const ConfidentialResearch = () => {
  return (
    <section id="research" className="bg-white dark:bg-gray-900">
      <div className="container-section">
        <h2 className="section-title text-center mx-auto after:left-1/4">Confidential Research & IP</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
          Work that's deliberately kept out of the public repository list above.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="card border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center mb-4">
              <div className="mr-4 bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full">
                <Lock className="h-6 w-6 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold">MONAD — Capsule Kernel Research</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              Ongoing research into a capsule-based kernel architecture: a bare-metal kernel and native
              graphical desktop prototype integrating capsule-scoped hardware services.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Implementation and internal design remain confidential. Demo available on request.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="card border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center mb-4">
              <div className="mr-4 bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full">
                <FileCheck className="h-6 w-6 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold">Intellectual Property</h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <span className="font-medium">Zero Trace Link – The Stealther</span>
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Indian patent application no. 202441102986; filed 25 Dec 2024, published 3 Jan 2025.
              Application, not a granted patent.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ConfidentialResearch;
