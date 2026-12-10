import { useEffect, useMemo, useState } from 'react'
import {
  Bell,
  Boxes,
  Download,
  LayoutDashboard,
  LogOut,
  MoreHorizontal,
  Package,
  PackagePlus,
  ChevronDown,
  ChevronRight,
  CircleUserRound,
  Heart,
  Menu,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  TrendingDown,
  TrendingUp,
  Truck,
  Users,
  WalletCards,
  Warehouse,
  X,
} from 'lucide-react'
import './index.css'

type Product = {
  id: number
  name: string
  brand: string
  price: number
  unit: string
  oldPrice?: number
  image: string
  badge?: string
}

const categories = [
  { name: 'Ciment', count: '18 produits', image: 'https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=700&q=85' },
  { name: 'Tôles', count: '32 produits', image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&q=85' },
  { name: 'Fer à béton', count: '24 produits', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=85' },
  { name: 'Quincaillerie', count: '68 produits', image: 'https://images.unsplash.com/photo-1581147036324-c1c2c3a36944?auto=format&fit=crop&w=700&q=85' },
  { name: 'Plomberie', count: '41 produits', image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=700&q=85' },
  { name: 'Peinture', count: '53 produits', image: 'https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=700&q=85' },
]

const products: Product[] = [
  { id: 1, name: 'Ciment Portland 42.5R', brand: 'DANGOTE', price: 43000, unit: 'Sac de 50 kg', oldPrice: 46000, badge: 'PROMO', image: 'https://images.unsplash.com/photo-1599708153386-62e21bcdbdd4?auto=format&fit=crop&w=700&q=85' },
  { id: 2, name: 'Tôle ondulée galvanisée', brand: 'SAFAL', price: 68500, unit: 'Feuille 3 m', badge: 'POPULAIRE', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=85' },
  { id: 3, name: 'Fer à béton Ø 12 mm', brand: 'AFRICA STEEL', price: 38200, unit: 'Barre de 12 m', image: 'https://images.unsplash.com/photo-1536895058696-a69b1c7ba34f?auto=format&fit=crop&w=700&q=85' },
  { id: 4, name: 'Peinture murale satinée', brand: 'KOLOR', price: 94000, unit: 'Seau de 20 L', oldPrice: 105000, image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=700&q=85' },
]

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`brand ${light ? 'brand-light' : ''}`}>
      <svg className="brand-mark" viewBox="0 0 54 54" aria-hidden="true">
        <rect x="2" y="5" width="11" height="44" rx="1" fill="currentColor" />
        <path d="M15 27L31 5H46L29 27L47 49H32L15 27Z" fill="currentColor" />
      </svg>
      <span className="brand-name">kivora</span>
    </div>
  )
}

type AdminView = 'dashboard' | 'orders' | 'products' | 'inventory' | 'deliveries' | 'customers'

const adminOrders = [
  { id: 'KV-2608', customer: 'Jean Niyonkuru', date: '10 déc., 14:32', amount: '384 500', status: 'En préparation', payment: 'Payé' },
  { id: 'KV-2607', customer: 'Aline Mukeshimana', date: '10 déc., 12:18', amount: '156 000', status: 'Confirmée', payment: 'Payé' },
  { id: 'KV-2606', customer: 'Émile Ndayisaba', date: '10 déc., 11:05', amount: '742 000', status: 'En livraison', payment: 'À régler' },
  { id: 'KV-2605', customer: 'Carine Uwimana', date: '09 déc., 17:44', amount: '92 500', status: 'Livrée', payment: 'Payé' },
  { id: 'KV-2604', customer: 'Patrick Habonimana', date: '09 déc., 15:20', amount: '260 000', status: 'Annulée', payment: 'Remboursé' },
]

const adminProducts = [
  { name: 'Ciment Portland 42.5R', brand: 'Dangote', category: 'Ciment', stock: 128, price: '43 000', status: 'Disponible' },
  { name: 'Tôle ondulée galvanisée', brand: 'Safal', category: 'Tôles', stock: 46, price: '68 500', status: 'Disponible' },
  { name: 'Fer à béton Ø 12 mm', brand: 'Africa Steel', category: 'Fer à béton', stock: 8, price: '38 200', status: 'Stock faible' },
  { name: 'Peinture murale satinée', brand: 'Kolor', category: 'Peinture', stock: 22, price: '94 000', status: 'Disponible' },
]

function AdminApp() {
  const [view, setView] = useState<AdminView>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [orderStatus, setOrderStatus] = useState<Record<string, string>>({})
  const [searchTerm, setSearchTerm] = useState('')
  const [productModal, setProductModal] = useState(false)

  const navItems: Array<{ id: AdminView; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'dashboard', label: 'Vue d’ensemble', icon: LayoutDashboard },
    { id: 'orders', label: 'Commandes', icon: ShoppingCart },
    { id: 'products', label: 'Produits', icon: Package },
    { id: 'inventory', label: 'Inventaire', icon: Warehouse },
    { id: 'deliveries', label: 'Livraisons', icon: Truck },
    { id: 'customers', label: 'Clients', icon: Users },
  ]

  const filteredOrders = adminOrders.filter((order) =>
    `${order.id} ${order.customer}`.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const selectView = (nextView: AdminView) => {
    setView(nextView)
    setSidebarOpen(false)
  }

  return (
    <div className="admin-shell">
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar-open' : ''}`}>
        <div className="admin-brand">
          <Logo light />
          <button className="admin-sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Fermer"><X /></button>
        </div>
        <nav className="admin-nav">
          <p>GESTION</p>
          {navItems.map((item) => (
            <button key={item.id} className={view === item.id ? 'active' : ''} onClick={() => selectView(item.id)}>
              <item.icon size={18} />
              <span>{item.label}</span>
              {item.id === 'orders' && <b>12</b>}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <button><Settings size={18} /><span>Paramètres</span></button>
          <button onClick={() => { window.location.hash = 'accueil' }}><LogOut size={18} /><span>Retour au site</span></button>
        </div>
      </aside>

      {sidebarOpen && <button className="admin-backdrop" onClick={() => setSidebarOpen(false)} aria-label="Fermer le menu" />}

      <main className="admin-main">
        <header className="admin-header">
          <div className="admin-header-left">
            <button className="admin-menu" onClick={() => setSidebarOpen(true)} aria-label="Menu"><Menu /></button>
            <div>
              <p>Administration</p>
              <h1>{navItems.find((item) => item.id === view)?.label}</h1>
            </div>
          </div>
          <div className="admin-header-actions">
            <label className="admin-global-search">
              <Search size={16} />
              <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Rechercher" />
            </label>
            <button className="admin-notification" aria-label="Notifications"><Bell size={19} /><span /></button>
            <button className="admin-profile">
              <span>IN</span>
              <div><b>Irénée N.</b><small>Super administrateur</small></div>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>

        <div className="admin-content">
          {view === 'dashboard' && (
            <>
              <div className="admin-welcome">
                <div><p>Mercredi 10 décembre 2026</p><h2>Bonjour, Irénée.</h2></div>
                <button className="admin-primary" onClick={() => setProductModal(true)}><PackagePlus size={17} />Ajouter un produit</button>
              </div>

              <section className="admin-stat-grid">
                <article className="admin-stat-card">
                  <div className="admin-stat-icon navy"><WalletCards /></div>
                  <div><p>Chiffre d'affaires</p><h3>24 850 000 <small>FBu</small></h3><span className="positive"><TrendingUp size={13} />12,8% ce mois</span></div>
                </article>
                <article className="admin-stat-card">
                  <div className="admin-stat-icon copper"><ShoppingCart /></div>
                  <div><p>Commandes</p><h3>248</h3><span className="positive"><TrendingUp size={13} />8,4% ce mois</span></div>
                </article>
                <article className="admin-stat-card">
                  <div className="admin-stat-icon blue"><Truck /></div>
                  <div><p>Livraisons actives</p><h3>18</h3><span><b>7</b> en attente</span></div>
                </article>
                <article className="admin-stat-card">
                  <div className="admin-stat-icon amber"><Boxes /></div>
                  <div><p>Stocks faibles</p><h3>9</h3><span className="negative"><TrendingDown size={13} />À réapprovisionner</span></div>
                </article>
              </section>

              <section className="admin-dashboard-grid">
                <article className="admin-panel sales-panel">
                  <div className="admin-panel-head">
                    <div><p>APERÇU DES VENTES</p><h3>Évolution du chiffre d'affaires</h3></div>
                    <button>Période : 30 jours <ChevronDown size={14} /></button>
                  </div>
                  <div className="admin-chart">
                    <div className="chart-y"><span>3M</span><span>2M</span><span>1M</span><span>0</span></div>
                    <div className="chart-bars">
                      {[42,58,47,64,55,78,68,82,74,91,83,96].map((height, index) => (
                        <div key={index}><span style={{ height: `${height}%` }} /><small>{index % 2 === 0 ? `${index + 1}` : ''}</small></div>
                      ))}
                    </div>
                  </div>
                </article>

                <article className="admin-panel status-panel">
                  <div className="admin-panel-head"><div><p>COMMANDES</p><h3>Par statut</h3></div><button><MoreHorizontal /></button></div>
                  <div className="status-chart">
                    <div className="status-donut"><div><strong>248</strong><span>Total</span></div></div>
                    <div className="status-list">
                      <p><i className="dot-navy" /><span>Livrées</span><b>142</b></p>
                      <p><i className="dot-copper" /><span>En cours</span><b>67</b></p>
                      <p><i className="dot-blue" /><span>Confirmées</span><b>27</b></p>
                      <p><i className="dot-grey" /><span>Annulées</span><b>12</b></p>
                    </div>
                  </div>
                </article>
              </section>

              <section className="admin-bottom-grid">
                <article className="admin-panel recent-orders">
                  <div className="admin-panel-head"><div><p>ACTIVITÉ RÉCENTE</p><h3>Dernières commandes</h3></div><button onClick={() => setView('orders')}>Voir tout</button></div>
                  <div className="admin-table-wrap">
                    <table>
                      <thead><tr><th>Commande</th><th>Client</th><th>Montant</th><th>Statut</th></tr></thead>
                      <tbody>{adminOrders.slice(0, 4).map((order) => (
                        <tr key={order.id}><td><b>{order.id}</b></td><td>{order.customer}</td><td><b>{order.amount} FBu</b></td><td><span className={`status-badge status-${order.status.replace(/\s/g, '-').toLowerCase()} `}>{order.status}</span></td></tr>
                      ))}</tbody>
                    </table>
                  </div>
                </article>
                <article className="admin-panel alert-panel">
                  <div className="admin-panel-head"><div><p>INVENTAIRE</p><h3>Alertes de stock</h3></div><button onClick={() => setView('inventory')}>Gérer</button></div>
                  {adminProducts.filter((product) => product.stock < 20).map((product) => (
                    <div className="stock-alert" key={product.name}><span className="stock-icon"><Package /></span><div><b>{product.name}</b><small>{product.brand} · {product.category}</small></div><strong>{product.stock}<small> unités</small></strong></div>
                  ))}
                  <div className="stock-alert"><span className="stock-icon"><Package /></span><div><b>Tuyau PVC Ø 110 mm</b><small>Plomberie · PVC</small></div><strong>5<small> unités</small></strong></div>
                </article>
              </section>
            </>
          )}

          {view === 'orders' && (
            <section className="admin-panel full-admin-table">
              <div className="admin-panel-head"><div><p>VENTES</p><h3>Toutes les commandes</h3></div><button className="admin-export"><Download size={16} />Exporter</button></div>
              <div className="admin-table-wrap"><table><thead><tr><th>Commande</th><th>Client</th><th>Date</th><th>Montant</th><th>Paiement</th><th>Statut</th></tr></thead><tbody>
                {filteredOrders.map((order) => <tr key={order.id}><td><b>{order.id}</b></td><td>{order.customer}</td><td>{order.date}</td><td><b>{order.amount} FBu</b></td><td>{order.payment}</td><td><select value={orderStatus[order.id] ?? order.status} onChange={(event) => setOrderStatus((current) => ({ ...current, [order.id]: event.target.value }))}><option>Confirmée</option><option>En préparation</option><option>Prête pour livraison</option><option>En livraison</option><option>Livrée</option><option>Annulée</option></select></td></tr>)}
              </tbody></table></div>
            </section>
          )}

          {view === 'products' && (
            <section className="admin-panel full-admin-table">
              <div className="admin-panel-head"><div><p>CATALOGUE</p><h3>Produits</h3></div><button className="admin-primary" onClick={() => setProductModal(true)}><Plus size={16} />Nouveau produit</button></div>
              <div className="admin-table-wrap"><table><thead><tr><th>Produit</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Statut</th><th /></tr></thead><tbody>
                {adminProducts.map((product) => <tr key={product.name}><td><b>{product.name}</b><small className="table-subtitle">{product.brand}</small></td><td>{product.category}</td><td><b>{product.price} FBu</b></td><td>{product.stock}</td><td><span className={`status-badge ${product.status === 'Disponible' ? 'status-disponible' : 'status-stock-faible'}`}>{product.status}</span></td><td><button className="table-action"><MoreHorizontal /></button></td></tr>)}
              </tbody></table></div>
            </section>
          )}

          {view === 'inventory' && (
            <section className="admin-panel full-admin-table">
              <div className="admin-panel-head"><div><p>ENTREPÔT</p><h3>État des stocks</h3></div><button className="admin-primary"><PackagePlus size={16} />Entrée de stock</button></div>
              <div className="inventory-summary"><div><span>Valeur totale</span><b>38 420 000 FBu</b></div><div><span>Références</span><b>236</b></div><div><span>Stock faible</span><b>9</b></div></div>
              <div className="admin-table-wrap"><table><thead><tr><th>Produit</th><th>Catégorie</th><th>Stock disponible</th><th>Niveau</th><th>Valeur</th></tr></thead><tbody>
                {adminProducts.map((product) => <tr key={product.name}><td><b>{product.name}</b></td><td>{product.category}</td><td>{product.stock}</td><td><div className="stock-level"><span style={{ width: `${Math.min(product.stock * 2, 100)}%` }} /></div></td><td><b>{(product.stock * product.price.replace(/\s/g, '').length).toLocaleString()} FBu</b></td></tr>)}
              </tbody></table></div>
            </section>
          )}

          {view === 'deliveries' && (
            <section className="admin-panel full-admin-table">
              <div className="admin-panel-head"><div><p>LOGISTIQUE</p><h3>Livraisons actives</h3></div><button className="admin-primary"><Truck size={16} />Nouvelle livraison</button></div>
              <div className="delivery-cards">{['En préparation', 'Prête pour livraison', 'En transit'].map((status, index) => <div key={status}><span>{[7, 4, 18][index]}</span><p>{status}</p></div>)}</div>
              <div className="admin-table-wrap"><table><thead><tr><th>Commande</th><th>Destination</th><th>Livreur</th><th>État</th><th>Estimation</th></tr></thead><tbody>
                <tr><td><b>KV-2606</b></td><td>Gihofi, Bujumbura</td><td>Claude M.</td><td><span className="status-badge status-en-livraison">En transit</span></td><td>12:45</td></tr>
                <tr><td><b>KV-2608</b></td><td>Rohero, Bujumbura</td><td>Non assigné</td><td><span className="status-badge status-en-préparation">En préparation</span></td><td>15:30</td></tr>
              </tbody></table></div>
            </section>
          )}

          {view === 'customers' && (
            <section className="admin-panel full-admin-table">
              <div className="admin-panel-head"><div><p>BASE CLIENT</p><h3>Clients enregistrés</h3></div><button className="admin-export"><Download size={16} />Exporter</button></div>
              <div className="admin-table-wrap"><table><thead><tr><th>Client</th><th>Téléphone</th><th>Commandes</th><th>Dernière commande</th><th>Total dépensé</th></tr></thead><tbody>
                {adminOrders.map((order, index) => <tr key={order.id}><td><b>{order.customer}</b></td><td>+257 79 0{index} 2 1{index}</td><td>{[8, 5, 12, 3, 2][index]}</td><td>{order.date}</td><td><b>{[640000, 285000, 980000, 156000, 260000][index].toLocaleString()} FBu</b></td></tr>)}
              </tbody></table></div>
            </section>
          )}
        </div>
      </main>

      {productModal && (
        <div className="admin-modal-backdrop" onClick={() => setProductModal(false)}>
          <section className="admin-modal" onClick={(event) => event.stopPropagation()}>
            <div className="admin-modal-head"><div><p>NOUVEAU PRODUIT</p><h2>Ajouter au catalogue</h2></div><button onClick={() => setProductModal(false)}><X /></button></div>
            <form onSubmit={(event) => event.preventDefault()}>
              <label>Nom du produit<input placeholder="Ex. Ciment Portland 42.5R" /></label>
              <div className="admin-form-grid"><label>Marque<input placeholder="Marque" /></label><label>Catégorie<select><option>Ciment</option><option>Tôles</option><option>Fer à béton</option></select></label></div>
              <div className="admin-form-grid"><label>Prix FBu<input type="number" placeholder="0" /></label><label>Stock initial<input type="number" placeholder="0" /></label></div>
              <label>Unité de vente<input placeholder="Ex. Sac de 50 kg" /></label>
              <button className="admin-primary" type="submit">Enregistrer le produit</button>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

function App() {
  const [cartCount, setCartCount] = useState(2)
  const [favorites, setFavorites] = useState<number[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [quantities, setQuantities] = useState<Record<number, number>>({})
  const [adminMode, setAdminMode] = useState(() => window.location.hash === '#admin')

  useEffect(() => {
    const handleHashChange = () => setAdminMode(window.location.hash === '#admin')
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const searchSuggestions = useMemo(
    () => products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()) || product.brand.toLowerCase().includes(search.toLowerCase())),
    [search],
  )

  const toggleFavorite = (id: number) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  const changeQuantity = (id: number, delta: number) => {
    setQuantities((current) => ({ ...current, [id]: Math.max(1, (current[id] ?? 1) + delta) }))
  }

  if (adminMode) {
    return <AdminApp />
  }

  return (
    <div className="site-shell">
      <header>
        <div className="topbar">
          <div className="container topbar-inner">
            <p>Livraison partout au Burundi</p>
            <div className="topbar-actions">
              <span><Phone size={13} /> +257 69 00 00 00</span>
              <button>Français <ChevronDown size={13} /></button>
            </div>
          </div>
        </div>
        <nav className="navbar">
          <div className="container nav-inner">
            <button className="menu-button" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X /> : <Menu />}
            </button>
            <Logo />
            <div className={`nav-links ${mobileOpen ? 'nav-links-open' : ''}`}>
              <a className="active" href="#accueil">Accueil</a>
              <a href="#produits">Produits <ChevronDown size={14} /></a>
              <a href="#categories">Catégories</a>
              <a href="#livraison">Livraison</a>
              <a href="#apropos">À propos</a>
            </div>
            <div className="nav-tools">
              <button className="icon-button" aria-label="Rechercher"><Search /></button>
              <button className="icon-button account-button" aria-label="Administration" onClick={() => { window.location.hash = 'admin' }}><CircleUserRound /></button>
              <button className="icon-button cart-button" aria-label="Panier" onClick={() => setCartOpen(true)}>
                <ShoppingCart />
                <span>{cartCount}</span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="accueil">
          <div className="hero-image" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Matériaux fiables · Livraison rapide</p>
              <h1>Tout pour construire.<br /><strong>Livré chez vous.</strong></h1>
              <p className="hero-description">Achetez vos matériaux de construction auprès d'un partenaire de confiance. Qualité garantie, prix clairs et livraison partout à Gihofi et au-delà.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#produits">Explorer les produits</a>
                <a className="button button-secondary" href="#contact">Contacter l'équipe</a>
              </div>
              <div className="hero-trust">
                <span><ShieldCheck size={20} /> Qualité certifiée</span>
                <span><Truck size={20} /> Livraison suivie</span>
              </div>
            </div>
          </div>
        </section>

        <section className="search-strip">
          <div className="container search-inner">
            <div className="search-box">
              <Search size={20} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher ciment, tôles, peinture..."
                aria-label="Rechercher un produit"
              />
              {search && (
                <div className="suggestions">
                  {searchSuggestions.length ? searchSuggestions.map((product) => (
                    <button key={product.id} onClick={() => setSearch(product.name)}>
                      <img src={product.image} alt="" />
                      <span><b>{product.name}</b><small>{product.brand}</small></span>
                      <ChevronRight size={16} />
                    </button>
                  )) : <p>Aucun produit trouvé</p>}
                </div>
              )}
            </div>
            <button className="zone-button">Gihofi <ChevronDown size={16} /></button>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            <div><PackageCheck /><span><b>Produits disponibles</b><small>Stock vérifié en temps réel</small></span></div>
            <div><Truck /><span><b>Livraison fiable</b><small>Suivi de commande sécurisé</small></span></div>
            <div><ShieldCheck /><span><b>Paiement sécurisé</b><small>Plusieurs options disponibles</small></span></div>
            <div><Phone /><span><b>Conseil professionnel</b><small>Notre équipe vous accompagne</small></span></div>
          </div>
        </section>

        <section className="section categories-section" id="categories">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker">Nos rayons</p><h2>Explorer par catégorie</h2></div>
              <a href="#produits">Toutes les catégories</a>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <a className="category-card" href="#produits" key={category.name}>
                  <img src={category.image} alt="" />
                  <div className="category-overlay" />
                  <div className="category-copy"><h3>{category.name}</h3><p>{category.count}</p></div>
                  <span className="category-arrow"><ChevronRight /></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section products-section" id="produits">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker">Sélection du moment</p><h2>Produits populaires</h2></div>
              <a href="#produits">Voir tout</a>
            </div>
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.id}>
                  {product.badge && <span className={`product-badge ${product.badge === 'PROMO' ? 'badge-promo' : ''}`}>{product.badge}</span>}
                  <button
                    className={`favorite-button ${favorites.includes(product.id) ? 'favorite-active' : ''}`}
                    onClick={() => toggleFavorite(product.id)}
                    aria-label="Ajouter aux favoris"
                  ><Heart size={18} fill={favorites.includes(product.id) ? 'currentColor' : 'none'} /></button>
                  <div className="product-image"><img src={product.image} alt={product.name} /></div>
                  <div className="product-info">
                    <p className="product-brand">{product.brand}</p>
                    <h3>{product.name}</h3>
                    <p className="product-unit">{product.unit}</p>
                    <div className="product-bottom">
                      <div className="price">
                        {product.oldPrice && <small>{product.oldPrice.toLocaleString('fr-FR')} FBu</small>}
                        <strong>{product.price.toLocaleString('fr-FR')} <span>FBu</span></strong>
                      </div>
                      <div className="quantity">
                        <button onClick={() => changeQuantity(product.id, -1)} aria-label="Réduire"><Minus size={13} /></button>
                        <span>{quantities[product.id] ?? 1}</span>
                        <button onClick={() => changeQuantity(product.id, 1)} aria-label="Ajouter"><Plus size={13} /></button>
                      </div>
                    </div>
                    <button className="add-button" onClick={() => setCartCount((count) => count + (quantities[product.id] ?? 1))}>
                      <ShoppingCart size={17} /> Ajouter au panier
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="promo-section" id="livraison">
          <div className="container promo-inner">
            <div className="promo-copy">
              <p className="section-kicker">Livraison KIVORA</p>
              <h2>Du dépôt jusqu'à<br />votre chantier.</h2>
              <p>Gérez vos livraisons sans surprise. Nous préparons, transportons et suivons votre commande jusqu’à destination.</p>
              <a className="button button-primary" href="#contact">Calculer mes frais</a>
            </div>
            <div className="promo-visual">
              <div className="promo-image">
                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85" alt="Camion de livraison" />
              </div>
              <div className="delivery-card">
                <span><Truck /></span>
                <div><small>Livraison confirmée</small><strong>Bujumbura · Gihofi</strong></div>
                <b>2h 30</b>
              </div>
            </div>
          </div>
        </section>

        <section className="section steps-section">
          <div className="container">
            <div className="steps-heading"><p className="section-kicker">Simple et rapide</p><h2>Commander en 3 étapes</h2></div>
            <div className="steps-grid">
              <div className="step"><span>01</span><h3>Choisissez vos produits</h3><p>Parcourez notre catalogue et ajoutez vos matériaux au panier.</p></div>
              <div className="step"><span>02</span><h3>Confirmez la livraison</h3><p>Indiquez votre adresse, vos disponibilités et votre mode de paiement.</p></div>
              <div className="step"><span>03</span><h3>Recevez votre commande</h3><p>Suivez votre livraison et recevez vos produits directement au chantier.</p></div>
            </div>
          </div>
        </section>

        <section className="newsletter" id="contact">
          <div className="container newsletter-inner">
            <div><p className="section-kicker">Restez informé</p><h2>Nos meilleures offres, directement chez vous.</h2></div>
            <form onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder="Votre adresse email" aria-label="Adresse email" />
              <button type="submit">S'inscrire</button>
            </form>
          </div>
        </section>
      </main>

      <footer id="apropos">
        <div className="container footer-main">
          <div className="footer-brand">
            <Logo light />
            <p>Construire l'avenir, ensemble.</p>
            <div className="footer-socials"><button>in</button><button>f</button><button>ig</button></div>
          </div>
          <div><h3>Boutique</h3><a href="#produits">Tous les produits</a><a href="#categories">Ciment</a><a href="#categories">Tôles</a><a href="#categories">Fer à béton</a></div>
          <div><h3>KIVORA</h3><a href="#apropos">À propos</a><a href="#livraison">Livraison</a><a href="#contact">Nous contacter</a><a href="#faq">FAQ</a></div>
          <div><h3>Contact</h3><p>Gihofi, Bujumbura</p><p>+257 69 00 00 00</p><p>bonjour@kivora.bi</p></div>
        </div>
        <div className="container footer-bottom"><p>© 2026 KIVORA. Tous droits réservés.</p><div><a href="#confidentialite">Confidentialité</a><a href="#conditions">Conditions d'utilisation</a></div></div>
      </footer>

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="cart-header"><h2>Mon panier <span>{cartCount}</span></h2><button onClick={() => setCartOpen(false)}><X /></button></div>
            <div className="cart-empty"><ShoppingCart /><h3>Votre panier est prêt</h3><p>{cartCount} article(s) sélectionné(s)</p></div>
            <button className="button button-primary cart-checkout" onClick={() => setCartOpen(false)}>Voir mon panier</button>
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
