if (document.querySelector('.htBlock-normalTable.specific-table td.custom1') &&
    document.querySelector('td[data-ht-sort-index="CUSTOM_DISPLAY_NAME_1"]')) {
  chrome.runtime.sendMessage('card').catch(()=>{});
  document.querySelector('.htBlock-header_logoutButton')?.addEventListener('click', () => {
    chrome.runtime.sendMessage('clear').catch(()=>{});
  }, true);
} else if (document.querySelector('#login_password')) {
  chrome.runtime.sendMessage('clear').catch(()=>{});
}
