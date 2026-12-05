import { Icon, type IconName } from '../common'

const layers: { label: string; core?: boolean; nodes: [IconName, string][] }[] = [
  { label: 'Channels', nodes: [['monitor', 'Web apps'], ['phone', 'Mobile'], ['voice', 'Voice']] },
  { label: 'Applications', core: true, nodes: [['layers', 'Custom software'], ['chart', 'Dashboards'], ['users', 'Portals']] },
  { label: 'Intelligence', nodes: [['sparkle', 'AI assistants'], ['voice', 'Voice agents'], ['flow', 'Automation']] },
  { label: 'Foundation', nodes: [['plug', 'APIs'], ['database', 'Data'], ['cloud', 'Cloud']] },
]

/** Hero visual: how Amiro's capabilities fit together as one system. */
export function ArchitectureVisual() {
  return (
    <figure className="arch" aria-label="Diagram of the solution layers Amiro Tech delivers: channels, applications, intelligence and foundation">
      <div className="arch__head">
        <div className="arch__dots" aria-hidden="true"><i /><i /><i /></div>
        <b>Solution architecture</b>
        <span>v2</span>
      </div>
      <span className="arch__beam" aria-hidden="true" />
      {layers.map((layer, li) => (
        <div className={['arch__layer', layer.core ? 'arch__layer--core' : ''].filter(Boolean).join(' ')} key={layer.label} style={{ ['--li' as string]: li }}>
          <span className="arch__label">{layer.label}</span>
          <div className="arch__nodes">
            {layer.nodes.map(([icon, label], ni) => (
              <span className="arch__node" key={label} style={{ ['--ni' as string]: ni }}>
                <Icon name={icon} />
                {label}
              </span>
            ))}
          </div>
        </div>
      ))}
      <div className="arch__foot">
        <span>One delivery team, end to end</span>
        <small>Discover → Design → Build → Support</small>
      </div>
    </figure>
  )
}

const rows: [string, string, 'ok' | 'due'][] = [
  ['UT flaw detector', 'Calibrated', 'ok'],
  ['Thickness gauge', 'Due soon', 'due'],
  ['Probe set A', 'Calibrated', 'ok'],
  ['Magnetic yoke', 'Calibrated', 'ok'],
]

/** Illustrative product interface. Contains no real client data. */
export function InventoryMock() {
  return (
    <figure style={{ margin: 0, width: '100%' }}>
      <div className="ui-mock" aria-hidden="true">
        <div className="ui-mock__bar"><i /><i /><i /><span>inventory · compliance</span></div>
        <div className="ui-mock__body">
          <div className="ui-mock__side">
            <span className="is-active">Overview</span>
            <span>Inventory</span>
            <span>Calibration</span>
            <span>Compliance</span>
            <span>Audit log</span>
            <span>Reports</span>
          </div>
          <div className="ui-mock__main">
            <div className="ui-mock__title">Equipment overview</div>
            <div className="ui-mock__kpis">
              <div className="ui-mock__kpi"><small>In service</small><i style={{ ['--w' as string]: '78%' }} /></div>
              <div className="ui-mock__kpi"><small>Calibration</small><i style={{ ['--w' as string]: '64%' }} /></div>
              <div className="ui-mock__kpi"><small>Documentation</small><i style={{ ['--w' as string]: '88%' }} /></div>
            </div>
            <div className="ui-mock__table">
              <div className="ui-mock__row"><span>Equipment</span><span>Status</span><span>Owner</span></div>
              {rows.map(([name, status, tone]) => (
                <div className="ui-mock__row" key={name}>
                  <span>{name}</span>
                  <span className={['ui-mock__pill', tone === 'due' ? 'ui-mock__pill--due' : ''].filter(Boolean).join(' ')}>{status}</span>
                  <b />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="ui-caption">Illustrative interface — no client data shown.</figcaption>
    </figure>
  )
}
