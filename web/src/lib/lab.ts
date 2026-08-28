// homelab facts for the hero status panel. edited by hand for now — nothing here
// is fetched, so nothing about the lab's internals leaks. "running" is the only
// live value, worked out from the date below so it stays honest on its own.
export const LAB = {
  since: '2023-06-01', // when the lab first came up
  services: 14,
  hosts: 'Proxmox · 3 VMs',
  edge: 'Cloudflare Tunnel',
}

// a rough "2y 3mo" from the start date to now, for the running row
export function labAge(since = LAB.since): string {
  const start = new Date(since)
  const now = new Date()
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
  if (now.getDate() < start.getDate()) months -= 1
  const years = Math.floor(months / 12)
  const rem = months % 12
  const parts: string[] = []
  if (years) parts.push(`${years}y`)
  if (rem) parts.push(`${rem}mo`)
  return parts.join(' ') || '0mo'
}
