const erpServices = [
  { id: 'overview', label: 'Business Overview', href: 'business-overview.html', icon: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z' },
  { id: 'orders', label: 'Order Operations', href: 'order-operations.html', icon: 'M8 4H5v17h14V4h-3 M8 3h8v4H8z M8 12h8 M8 16h6' },
  { id: 'fulfillment', label: 'Warehouse & Fulfillment', icon: 'M3 21V8l9-5 9 5v13 M7 21v-9h10v9 M7 16h10 M7 19h10' },
  { id: 'inventory', label: 'Inventory & Replenishment', icon: 'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10 M7.5 5l9 4' },
  { id: 'finance', label: 'Finance & Reconciliation', icon: 'M4 5h16v14H4z M4 10h16 M8 15h4' },
  { id: 'pos', label: 'Store / POS', icon: 'M4 10v11h16V10 M3 10l2-6h14l2 6c0 2-3 3-4.5 1-1.5 2-3 2-4.5 0-1.5 2-3 2-4.5 0C6 13 3 12 3 10z M10 21v-5h4v5' }
];

const erpNavigation = document.querySelector('[data-erp-navigation]');
const requestedService = new URLSearchParams(location.search).get('service');
const emptyService = erpNavigation.dataset.erpNavigation === 'orders'
  ? erpServices.find(service => !service.href && service.id === requestedService)
  : undefined;
const currentService = emptyService?.id || erpNavigation.dataset.erpNavigation;

const navigationLabel = document.createElement('div');
navigationLabel.className = 'erp-navigation-label';
navigationLabel.textContent = 'Services';
erpNavigation.append(navigationLabel);

for (const service of erpServices) {
  const link = document.createElement('a');
  link.href = service.href || 'order-operations.html?service=' + service.id;
  if (service.id === currentService) link.setAttribute('aria-current', 'page');
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(icon.namespaceURI, 'path');
  path.setAttribute('d', service.icon);
  icon.append(path);
  const label = document.createElement('span');
  label.textContent = service.label;
  link.append(icon, label);
  erpNavigation.append(link);
}

if (emptyService) {
  const title = document.querySelector('h1');
  title.textContent = emptyService.label;
  document.title = emptyService.label + ' · OmniCommerce ERP';
  document.querySelectorAll('[data-order-content]').forEach(element => { element.hidden = true; });
}

function setServiceSubsections(items, activeId, onSelect) {
  erpNavigation.querySelector('.erp-subsections')?.remove();
  if (!items.length) return;
  const group = document.createElement('div');
  group.className = 'erp-subsections';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', erpServices.find(service => service.id === currentService).label + ' subsections');
  function select(id) {
    for (const button of group.children) {
      if (button.dataset.section === id) button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
    }
  }
  for (const item of items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.section = item.id;
    button.textContent = item.label;
    button.addEventListener('click', () => {
      select(item.id);
      onSelect(item.id);
    });
    group.append(button);
  }
  select(activeId);
  erpNavigation.querySelector('[aria-current="page"]').after(group);
  return select;
}
