                {!batchData ? (
                  <div className="text-center py-3">
                    <p className="text-slate-500 font-mono text-[11px]">No multi-barrel batches synced.</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      <Row label="Current Batch No"    value={fmt(batchData.production_lot)} accent="white" />
                      <Row label="Harvest Season"      value={fmt(batchData.harvest_season)} accent="white" />
                      <Row label="Total Load Size"     value={fmt(batchData.barrel_count, ' Barrels')} />
                      <Row label="Processing Medium"   value={fmt(batchData.processing_type)} accent="emerald" />
                    </div>

                    {batchData.data_source_url && (
                      <div className="pt-2 border-t border-slate-800">
                        <a
                          href={batchData.data_source_url}
                          target="_blank" rel="noreferrer"
                          className="flex items-center justify-center gap-3 w-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 py-3 rounded-xl text-xs font-mono font-bold text-emerald-400 transition-all active:scale-[0.98]"
                        >
                          <FileSpreadsheet size={15} /> Open Verified Report <ExternalLink size={12} className="opacity-70" />
                        </a>
                      </div>
                    )}
                    
                    {batchData.created_at && (
                      <p className="text-[9px] font-mono text-slate-500 pt-1 flex items-center gap-1">
                        <Clock size={9} /> Synchronized: {fmtDate(batchData.created_at)}
                      </p>
                    )}
                  </>
                )}
              </div>
            </section>

            {/* SECTION 3: EXTERNAL LAB QUALITY ANALYSIS */}
            <section className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">External Lab Quality Analysis</h4>
                {labAgo && (
                  <span className="text-[9px] font-mono text-emerald-500 flex items-center gap-1">
                    <Clock size={9} /> {labAgo}
                  </span>
                )}
              </div>

              <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-2.5 shadow-inner text-xs">
                {!labReport ? (
                  <div className="text-center py-3">
                    <p className="text-slate-500 font-mono text-[11px]">No external analysis files verified.</p>
                  </div>
                ) : (
                  <>
                    <Row label="Analysis Title"       value={labReport.report_title}      accent="white"   />
                    <Row label="Certificate ID"       value={labReport.report_reference} mono              />
                    <Row label="Testing Vector Class" value={labReport.test_category}     accent="emerald" upper />

                    {(labReport.created_at || labReport.test_id) && (
                      <p className="text-[9px] font-mono text-slate-500 pt-2 flex items-center gap-1 border-t border-slate-800">
                        <Clock size={9} /> Issued: {labReport.test_id || fmtDate(labReport.created_at)}
                      </p>
                    )}

                    {labReport.document_url && (
                      <a
                        href={labReport.document_url}
                        target="_blank" rel="noreferrer"
                        className="mt-1 flex items-center justify-center gap-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md active:scale-[0.98]"
                      >
                        <FileText size={13} /> Open Official Lab Report <ExternalLink size={11} />
                      </a>
                    )}
                  </>
                )}
              </div>
            </section>

            {/* Footer */}
            <div className="mt-auto border-t border-slate-800 pt-5">
              <p className="text-center text-[9px] font-mono text-slate-500 uppercase tracking-wider mt-3">
                Sri Mookambika Agro Foods Quality Hub © 2026
              </p>
            </div>

          </div>
        </div>
      )}

      {/* Admin Portal Gateway */}
      {showAdminPortal && (
        <div className="fixed inset-0 z-[200000] bg-slate-950 overflow-y-auto">
          <Admin onClose={() => setShowAdminPortal(false)} />
        </div>
      )}
    </>
  );
};

// ─── Row helper ───────────────────────────────────────────────────────────────

const Row = ({
  label, value, accent, mono, upper, limit
}: {
  label: string;
  value: string;
  accent?: 'white' | 'emerald';
  mono?: boolean;
  upper?: boolean;
  limit?: string;
}) => (
  <div className="flex items-center text-xs font-sans tracking-wide py-0.5">
    <span className="text-slate-400 min-w-[140px] text-left">{label}:</span>
    <div className="flex-1 flex justify-between items-center pl-2">
      <span className={[
        mono  ? 'font-mono'  : 'font-semibold',
        upper ? 'uppercase text-[10px] tracking-wider' : '',
        accent === 'emerald' ? 'font-mono font-bold text-emerald-400'
          : accent === 'white' ? 'font-mono font-bold text-white'
          : 'text-slate-200',
      ].filter(Boolean).join(' ')}>
        {value}
      </span>
      {limit && (
        <span className="font-mono text-[10px] text-slate-500 text-right min-w-[65px]">
          ({limit})
        </span>
      )}
    </div>
