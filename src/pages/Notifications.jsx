import React, {useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNotifications } from '../features/notifications/notificationsSlice'
import NotificationCard from '../components/NotificationCard'

const Notifications = () => {
  const dispatch = useDispatch();

  const {notifications, loading, error} = useSelector((state)=>state.notificationsInfo);

  useEffect(()=>{
    dispatch(fetchNotifications());
  }, [dispatch]);


  return (
    <>
    <div className="p-3 border-bottom sticky-top">
        <h4 className='brand-title'>Notifications</h4>
    </div>

    {loading && <p>Loading notifications...</p> }
    {error && <p className='text-danger'>{error}</p> }

    {!loading && !error && (
      notifications.length > 0 ? (
        <div className="row g-3 mt-3">
          {notifications.map((notification)=>(
            <div className='col-12 col-md-6 col-lg-4' key={notification.id}>
              <NotificationCard
              date={notification.notification_date} title={notification.title}
              name={notification.preacher_name} text={notification.scripture_text}
              url='https://www.youtube.com/'
               />
            </div>
          ))}
        </div>
      ):(
        <p className="text-secondary">No notifications found.</p>
      )
    )}
    </>
  )
}

export default Notifications