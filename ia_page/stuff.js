const alertPlaceholder = document.getElementById('liveAlertPlaceholder')
const appendAlert = (message, type) => {
  const wrapper = document.createElement('div')
  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible" role="alert">`,
    `   <div>${message}</div>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    '</div>'
  ].join('')

  alertPlaceholder.append(wrapper)
}

const alertTrigger = document.getElementById('liveAlertBtn')
if (alertTrigger) {
  alertTrigger.addEventListener('click', () => {
    appendAlert('Nice, you triggered this alert message!', 'success')
  })
}

document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('dataForm');
            const nameInput = document.getElementById('name');
            const descriptionInput = document.getElementById('description');
            const entriesContainer = document.getElementById('entries');
            
            // Cargar entradas existentes al iniciar
            loadEntries();
            
            // Manejar el envío del formulario
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Obtener valores del formulario
                const name = nameInput.value.trim();
                const description = descriptionInput.value.trim();
                
                if (name && description) {
                    // Guardar en localStorage
                    saveEntry(name, description);
                    
                    // Recargar las entradas
                    loadEntries();
                    
                    // Limpiar el formulario
                    form.reset();
                }
            });
            
            function saveEntry(name, description) {
                // Obtener entradas existentes o inicializar array vacío
                const entries = JSON.parse(localStorage.getItem('formEntries')) || [];
                
                // Añadir nueva entrada con marca de tiempo
                entries.push({
                    name,
                    description,
                    timestamp: new Date().toLocaleString()
                });
                
                // Guardar en localStorage
                localStorage.setItem('formEntries', JSON.stringify(entries));
            }
            
            function loadEntries() {
                // Obtener entradas de localStorage
                const entries = JSON.parse(localStorage.getItem('formEntries')) || [];
                
                // Limpiar contenedor
                entriesContainer.innerHTML = '';
                
                if (entries.length === 0) {
                    entriesContainer.innerHTML = '<p class="empty-message">No hay datos almacenados todavía.</p>';
                    return;
                }
                
                // Mostrar entradas en orden inverso (más reciente primero)
                entries.reverse().forEach(entry => {
                    const entryElement = document.createElement('div');
                    entryElement.className = 'entry';
                    entryElement.innerHTML = `
                        <h3>${entry.name} <span style="font-size: 0.8rem; color: #777;">- ${entry.timestamp}</span></h3>
                        <p>${entry.description}</p>
                    `;
                    entriesContainer.appendChild(entryElement);
                });
            }
        });