import Peer from 'peerjs'
import { ref, onUnmounted } from 'vue'

export function usePeer(myId) {
  const peer = ref(null)
  const connections = new Map()

  function connect() {
    peer.value = new Peer(myId, {
      host: '0.peerjs.com',
      port: 443,
      secure: true,
      config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] },
    })
    peer.value.on('open', (id) => console.log('Peer opened:', id))
    peer.value.on('connection', (conn) => {
      connections.set(conn.peer, conn)
      conn.on('data', (data) => handleIncoming(data))
      conn.on('close', () => connections.delete(conn.peer))
    })
  }

  function handleIncoming(data) {
    // placeholder – callers can listen on the peer and process packets themselves
    // This composable does not emit events; the LiveLayer will attach its own listeners.
  }

  function send(toPeerId, packet) {
    const conn = connections.get(toPeerId) || peer.value?.connect(toPeerId)
    if (!conn) return
    const doSend = () => conn.send(packet)
    if (conn.open) doSend()
    else conn.on('open', doSend)
  }

  function broadcast(packet) {
    connections.forEach((conn) => conn.open && conn.send(packet))
  }

  onUnmounted(() => peer.value?.destroy())
  return { peer, connect, send, broadcast }
}
