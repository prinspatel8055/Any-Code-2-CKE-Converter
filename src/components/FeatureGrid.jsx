import { motion } from "framer-motion";

function FeatureGrid({ features }) {
  return (
    <section id="features" className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="panel-kicker">Professional feature set</p>
          <h2 className="text-3xl font-black text-slate-950 dark:text-white">Everything a real converter tool needs</h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          The product is built as a focused developer utility, not a decorative landing page. Every control affects the workflow.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <motion.article
              className="feature-card"
              key={feature.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
            >
              <span className="feature-icon">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 text-lg font-black">{feature.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature.description}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default FeatureGrid;
