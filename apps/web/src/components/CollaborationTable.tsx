import { COLLABORATION_ROWS, type CollaborationRow } from "../data/mockData";

const STATUS_BADGE_CLASSES: Record<CollaborationRow["status"], string> = {
  Completed: "bg-status-completed-bg text-on-status-completed-bg",
  Pending: "bg-status-pending-bg text-on-status-pending-bg",
  "In Progress": "bg-status-progress-bg text-on-status-progress-bg",
};

export function CollaborationTable() {
  return (
    <article
      data-component-id="card-elevated"
      data-component-type="card"
      data-component-variant="elevated"
      className="bg-light-surface text-light-on-surface rounded-xl p-gutter-xl border border-light-outline/60 flex flex-col gap-gutter-md"
    >
      <header className="flex flex-wrap items-center justify-between gap-gutter-md">
        <h2
          data-design-text-token="headline-md"
          className="font-headline text-headline-md"
        >
          Project Collaboration
        </h2>
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted"
          >
            <span className="material-symbols-outlined text-body-md">
              group
            </span>
            <span data-design-text-token="label-sm">All Member</span>
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full border border-light-outline text-light-on-surface font-label text-label-sm hover:bg-light-surface-muted"
          >
            <span data-design-text-token="label-sm">Today</span>
            <span className="material-symbols-outlined text-body-md">
              expand_more
            </span>
          </button>
        </div>
      </header>

      <div
        data-component-id="table-standard"
        data-component-type="table"
        data-component-variant="standard"
        className="w-full overflow-x-auto"
      >
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-light-on-surface-muted">
              <th
                scope="col"
                className="py-gutter-sm pr-gutter-md font-body text-body-sm"
              >
                <span data-design-text-token="body-sm">Author</span>
              </th>
              <th
                scope="col"
                className="py-gutter-sm px-gutter-md font-body text-body-sm"
              >
                <span data-design-text-token="body-sm">Project</span>
              </th>
              <th
                scope="col"
                className="py-gutter-sm px-gutter-md font-body text-body-sm"
              >
                <span data-design-text-token="body-sm">Date</span>
              </th>
              <th
                scope="col"
                className="py-gutter-sm px-gutter-md font-body text-body-sm"
              >
                <span data-design-text-token="body-sm">Time Spend</span>
              </th>
              <th
                scope="col"
                className="py-gutter-sm pl-gutter-md font-body text-body-sm"
              >
                <span data-design-text-token="body-sm">Status</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline/40">
            {COLLABORATION_ROWS.map((row) => (
              <tr key={row.id}>
                <td className="py-gutter-md pr-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      data-design-text-token="label-sm"
                      className="w-5 h-5 rounded-full bg-light-primary text-light-on-primary inline-flex items-center justify-center font-label text-label-sm tabular-nums"
                    >
                      {row.id}
                    </span>
                    <span
                      data-design-text-token="label-lg"
                      className="font-label text-label-lg"
                    >
                      {row.author}
                    </span>
                  </div>
                </td>
                <td className="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted">
                  <span data-design-text-token="body-md">{row.project}</span>
                </td>
                <td className="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">{row.date}</span>
                </td>
                <td className="py-gutter-md px-gutter-md font-body text-body-md text-light-on-surface-muted tabular-nums">
                  <span data-design-text-token="body-md">{row.timeSpend}</span>
                </td>
                <td className="py-gutter-md pl-gutter-md">
                  <span
                    data-design-text-token="label-sm"
                    className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full font-label text-label-sm ${STATUS_BADGE_CLASSES[row.status]}`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
