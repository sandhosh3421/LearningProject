function NotificationCard({date, title, name, text, url}) {
  return (
    <div className="card h-100 shadow-sm">
        <div className="card-body d-flex flex-column">
          <div className="d-flex align-items-center mb-3">
            <p className="bg-light rounded-pill px-3 py-1 mb-0 small">{date}</p>
            <span className="badge bg-danger ms-auto shadow-sm">New</span>
          </div>
          <h5 className="mb-0 text-truncate overflow-hidden" style={{fontSize:'18px'}}>{title}</h5>
          <p className="text-secondary mb-2" style={{fontSize:'13px'}}>{name}</p>
          <p style={{fontSize:'14px'}}>{text}</p>
          {url && (<a href={url} target="_blank" 
           className="text-decoration-none bg-danger text-white py-1 px-2 rounded-pill ms-auto mt-auto shadow-sm"
           style={{fontSize:'14px'}}><i className="bi bi-person me-2"></i>Watch YouTube</a>)}
        </div>
    </div>
  )
}

export default NotificationCard