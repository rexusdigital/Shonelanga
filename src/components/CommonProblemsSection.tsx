import { ArrowUpRight } from 'lucide-react';
import { COMMON_PROBLEMS } from '../config/business';
import type { ProblemCategoryId } from '../data/vehicleAssistant';
import { SafeImage } from './SafeImage';

interface CommonProblemsSectionProps {
  onSelectProblem: (categoryId: ProblemCategoryId) => void;
}

export function CommonProblemsSection({
  onSelectProblem,
}: CommonProblemsSectionProps) {
  return (
    <section
      id="common-problems"
      aria-labelledby="common-problems-heading"
      className="w-full bg-[#F5F6F7] text-[#101114] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#101114]/70 mb-3">
              Common Vehicle Problems
            </p>
            <h2
              id="common-problems-heading"
              className="font-display font-extrabold text-3xl sm:text-5xl text-[#101114] tracking-tight leading-[1.02] text-balance"
            >
              Sound familiar?
            </h2>
            <p className="mt-3 text-base text-[#3D424A] leading-relaxed">
              Recognise the signs before a small problem becomes a bigger inconvenience.
            </p>
          </div>
          <p className="text-sm text-[#4D535C] max-w-xs">
            Select any symptom below to open the vehicle assistant with that category
            pre-selected.
          </p>
        </div>

        {/* Clean 6-column editorial grid: 3 equal cards on row 1, 2 wider cards on row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6">
          {COMMON_PROBLEMS.map((problem, index) => {
            const spanClass =
              index < 3
                ? 'lg:col-span-2'
                : index === 3
                  ? 'lg:col-span-3'
                  : 'sm:col-span-2 lg:col-span-3';

            return (
              <article
                key={problem.id}
                className={`group flex flex-col bg-white rounded-lg overflow-hidden border border-[#101114]/10 hover:border-[#101114]/30 transition-colors duration-200 ${spanClass}`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#101114] ${
                    index < 3 ? 'aspect-[4/3]' : 'aspect-[4/3] lg:aspect-[16/9]'
                  }`}
                >
                  <SafeImage
                    src={problem.image.src}
                    srcSet={problem.image.srcSet}
                    sizes={
                      index < 3
                        ? '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'
                        : '(max-width: 1023px) 100vw, 50vw'
                    }
                    width={problem.image.width}
                    height={problem.image.height}
                    alt={problem.imageAlt}
                    loading="lazy"
                    fallbackLabel={problem.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <span className="font-display font-bold text-sm tracking-[0.14em] text-[#555B64] tabular-nums mb-1.5">
                    {problem.number}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-[26px] text-[#101114] tracking-tight leading-tight">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#434952] leading-relaxed flex-1">
                    {problem.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#101114]/10">
                    <button
                      type="button"
                      onClick={() => onSelectProblem(problem.problemCategoryId)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101114] hover:text-[#101114] group/btn min-h-[40px]"
                    >
                      <span className="border-b-2 border-[#FFD200] pb-0.5 transition-colors">
                        Explore this problem
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
