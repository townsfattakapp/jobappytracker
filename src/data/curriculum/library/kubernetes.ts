import { defineTrack } from '../define'

export const kubernetes = defineTrack({
  id: 'track-kubernetes',
  title: 'Kubernetes',
  description: 'Kubernetes for engineers who deploy and run services on it: architecture and kubectl, workloads, Services and Ingress, config and storage, scheduling and autoscaling, systematic troubleshooting of Pending, ImagePullBackOff and CrashLoopBackOff pods, RBAC and Pod Security, Helm and cluster operations, then projects and interview questions.',
  family: 'Cloud, DevOps & Platform',
  kind: 'tooling',
  icon: '☸️',
  tags: ['kubernetes', 'k8s', 'containers', 'orchestration', 'kubectl', 'helm', 'devops', 'sre', 'cka'],
  languages: ['YAML', 'Shell'],
  explainMode: 'devops',
  code: { label: 'shell, YAML, HCL or Dockerfile, whichever fits', id: 'bash', fixed: true },
  supports: { labs: true, project: true },
  prerequisites: ['track-docker'],
  style: 'practice',
  categories: [
    {
      title: 'Architecture and Setup',
      description: 'How a cluster is built and how you talk to it.',
      topics: [
        {
          title: 'Desired state and the reconciliation loop',
          description: 'You declare objects (a Deployment with three replicas) and controllers keep comparing actual state with desired state and act to close the gap; this loop is why crashed pods are replaced and why kubectl apply can be run repeatedly.',
          concepts: ['Declarative objects: spec and status', 'Controllers and reconciliation', 'Self-healing by replacement', 'What Kubernetes does not do for you'],
          quiz: [
            ['spec versus status?', 'spec is what you want; status is what the system currently observes.'],
            ['Who recreates a deleted pod owned by a Deployment?', 'The ReplicaSet controller, to restore the desired replica count.'],
          ],
        },
        {
          title: 'Control plane components',
          description: 'kube-apiserver is the front door and the only component that talks to etcd; etcd stores cluster state, kube-scheduler places pods on nodes, kube-controller-manager runs the built-in controllers and cloud-controller-manager integrates nodes and load balancers with the cloud.',
          concepts: ['kube-apiserver as the single entry point', 'etcd as the cluster store', 'kube-scheduler filtering and scoring', 'Controller manager and cloud controller manager'],
          quiz: [
            ['Which component stores cluster state?', 'etcd.'],
            ['Does the scheduler start containers?', 'No, it only assigns a pod to a node; the kubelet there starts it.'],
            ['Why run an odd number of etcd members?', 'Raft needs a majority quorum: 3 members tolerate one failure, 5 tolerate two.'],
          ],
          prereqs: ['Desired state and the reconciliation loop'],
        },
        {
          title: 'Nodes, kubelet and the container runtime',
          description: 'Each node runs the kubelet (starts pods, reports status), kube-proxy (programs Service rules) and a CRI runtime such as containerd or CRI-O; dockershim was removed in 1.24, yet Docker-built images run unchanged because they are OCI images.',
          concepts: ['kubelet responsibilities', 'kube-proxy and Service rules', 'CRI runtimes containerd and CRI-O', 'The dockershim removal', 'Inspecting containers with crictl'],
          quiz: [
            ['In which release was dockershim removed?', 'Kubernetes 1.24.'],
            ['Do Docker-built images still work on Kubernetes?', 'Yes, they are OCI images that containerd and CRI-O run.'],
            ['Which CLI inspects containers on a containerd node?', 'crictl.'],
          ],
          prereqs: ['Control plane components'],
        },
        {
          title: 'Local and managed clusters',
          description: 'kind runs nodes as Docker containers and suits CI, minikube and k3d are quick local options, and EKS, GKE and AKS run the control plane for you while you still own nodes, add-ons and upgrades; picking the right one for practice and for work.',
          concepts: ['kind clusters in Docker', 'minikube and k3d', 'Managed control planes on EKS, GKE and AKS', 'Shared responsibility for managed clusters'],
          quiz: [
            ['How does kind run Kubernetes nodes?', 'Each node is a container.'],
            ['On EKS, who runs etcd?', 'AWS, as part of the managed control plane.'],
          ],
          prereqs: ['Nodes, kubelet and the container runtime'],
        },
        {
          title: 'kubectl and kubeconfig',
          description: 'kubeconfig holds clusters, users and contexts; kubectl get, describe, apply, delete, logs and exec cover daily work, -o yaml and -o wide add detail, kubectl explain documents fields, and --dry-run=client -o yaml generates manifests fast.',
          concepts: ['Clusters, users and contexts in kubeconfig', 'Switching context and namespace', 'Imperative versus declarative commands', 'Generating YAML with --dry-run', 'kubectl explain for field docs'],
          quiz: [
            ['Generate a Deployment manifest without creating it.', 'kubectl create deployment web --image=nginx --dry-run=client -o yaml.'],
            ['Set the default namespace for the current context.', 'kubectl config set-context --current --namespace=<ns>.'],
            ['Why prefer kubectl apply over create in pipelines?', 'apply is declarative and idempotent; it updates objects that already exist.'],
          ],
          prereqs: ['Local and managed clusters'],
        },
        {
          title: 'Namespaces, labels and selectors',
          description: 'Namespaces scope names, quotas and RBAC; labels are key-value tags that selectors use to connect Services and controllers to pods, and annotations carry non-identifying metadata. A label typo is behind many "Service has no endpoints" incidents.',
          concepts: ['Namespaces as scopes', 'Labels and recommended label keys', 'Equality and set-based selectors', 'Annotations for metadata'],
          quiz: [
            ['List pods labelled app=web in all namespaces.', 'kubectl get pods -l app=web -A.'],
            ['Are nodes and PersistentVolumes namespaced?', 'No, they are cluster-scoped.'],
            ['What links a Service to its pods?', 'The Service\'s label selector matching the pods\' labels.'],
          ],
          prereqs: ['kubectl and kubeconfig'],
        },
      ],
    },
    {
      title: 'Workloads and Pod Lifecycle',
      description: 'The objects that run your containers and how they start, update and stop.',
      topics: [
        {
          title: 'Pods and the pod lifecycle',
          description: 'A pod is one or more containers sharing a network namespace and volumes, scheduled together; pod phases (Pending, Running, Succeeded, Failed, Unknown), container states (Waiting, Running, Terminated) and restartPolicy describe where it is in its life.',
          concepts: ['Pods as the smallest deployable unit', 'Pod phases', 'Container states and reasons', 'restartPolicy options'],
          quiz: [
            ['Do containers in one pod share an IP address?', 'Yes, they share a network namespace and reach each other on localhost.'],
            ['Why not create bare pods in production?', 'Nothing recreates them if they or their node fail; use a controller such as a Deployment.'],
            ['Which restartPolicy do Deployments allow?', 'Only Always.'],
          ],
          prereqs: ['Namespaces, labels and selectors'],
        },
        {
          title: 'Init containers and sidecars',
          description: 'Init containers run to completion, in order, before app containers start (waiting for a dependency, running migrations, fetching config); native sidecars are init containers with restartPolicy: Always that keep running beside the app for proxies and log shippers.',
          concepts: ['Init container ordering', 'Typical init container jobs', 'Native sidecars with restartPolicy Always', 'Shared volumes between containers'],
          quiz: [
            ['What happens to the app container if an init container keeps failing?', 'It never starts; the init container is retried and the pod stays in Init status.'],
            ['How do you declare a native sidecar?', 'As an init container with restartPolicy: Always.'],
            ['Read the logs of an init container.', 'kubectl logs <pod> -c <init-container-name>.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'Deployments and ReplicaSets',
          description: 'A Deployment manages ReplicaSets, each owning the pods for one version of the pod template; changing the template creates a new ReplicaSet and shifts pods across, which is how stateless services are run, scaled and updated.',
          concepts: ['Pod templates and selectors', 'ReplicaSets per revision', 'Scaling with kubectl scale', 'Immutable Deployment selectors'],
          quiz: [
            ['What triggers a new rollout?', 'Any change to the pod template, such as the image or env.'],
            ['Does changing replicas create a new ReplicaSet?', 'No, scaling only changes the replica count.'],
            ['Can you change a Deployment\'s selector after creation?', 'No, spec.selector is immutable in apps/v1.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'Rolling updates and rollbacks',
          description: 'The RollingUpdate strategy replaces pods gradually within maxSurge and maxUnavailable, gated on readiness; kubectl rollout status, history, undo and restart manage it, and Recreate suits apps that cannot run two versions at once.',
          concepts: ['maxSurge and maxUnavailable', 'Readiness gating a rollout', 'rollout status, history and undo', 'rollout restart for config changes', 'The Recreate strategy'],
          quiz: [
            ['Roll a Deployment back to its previous version.', 'kubectl rollout undo deployment/<name>.'],
            ['Why can a rollout stall?', 'New pods never become ready, so old ones are kept; after progressDeadlineSeconds it is reported as failed.'],
            ['Restart all pods to pick up a changed Secret.', 'kubectl rollout restart deployment/<name>.'],
          ],
          prereqs: ['Deployments and ReplicaSets'],
        },
        {
          title: 'StatefulSets',
          description: 'For databases, Kafka and other stateful systems: pods get stable names (db-0, db-1), stable DNS through a headless Service and their own PersistentVolumeClaim from volumeClaimTemplates, with ordered start-up and scale-down.',
          concepts: ['Stable pod identity and ordinal names', 'Headless Service for per-pod DNS', 'Per-pod storage with volumeClaimTemplates', 'Ordered and parallel pod management'],
          quiz: [
            ['DNS name of pod 0 of StatefulSet db, governed by Service db, in namespace prod?', 'db-0.db.prod.svc.cluster.local.'],
            ['Are a StatefulSet\'s PVCs deleted when you scale down?', 'Not by default; persistentVolumeClaimRetentionPolicy controls it.'],
          ],
          prereqs: ['Deployments and ReplicaSets'],
        },
        {
          title: 'DaemonSets, Jobs and CronJobs',
          description: 'A DaemonSet runs one pod per matching node for log agents, node exporters and CNI; a Job runs pods to completion with completions, parallelism and backoffLimit; a CronJob creates Jobs on a cron schedule with concurrencyPolicy and history limits.',
          concepts: ['DaemonSets for node agents', 'Job completions, parallelism and backoffLimit', 'CronJob schedules and concurrencyPolicy', 'Cleaning up finished Jobs with TTL'],
          quiz: [
            ['Which workload runs a log collector on every node?', 'A DaemonSet.'],
            ['Stop a CronJob from overlapping runs.', 'Set concurrencyPolicy: Forbid.'],
            ['Which restartPolicy values can a Job use?', 'OnFailure or Never.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'Liveness, readiness and startup probes',
          description: 'A failing readiness probe removes a pod from Service endpoints, a failing liveness probe restarts the container, and a startup probe holds both off for slow starters; httpGet, tcpSocket, exec and grpc checks, and why liveness must never depend on a database.',
          concepts: ['Readiness and Service endpoints', 'Liveness and container restarts', 'Startup probes for slow boots', 'Probe timing fields', 'Keeping dependencies out of liveness checks'],
          quiz: [
            ['What happens when a readiness probe fails?', 'The pod is removed from Service endpoints but not restarted.'],
            ['Why not check the database in a liveness probe?', 'A database outage would restart every pod, turning a partial outage into a total one.'],
            ['When do you need a startup probe?', 'When the app starts slowly and liveness would kill it before it is up.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'Pod termination and graceful shutdown',
          description: 'On delete the pod is marked Terminating and removed from endpoints, preStop runs, SIGTERM is sent, and after terminationGracePeriodSeconds (30 s by default) SIGKILL follows; because endpoint removal races with SIGTERM, a short preStop sleep avoids dropped requests.',
          concepts: ['The termination sequence', 'Setting terminationGracePeriodSeconds', 'preStop hooks', 'Endpoint removal race and dropped requests'],
          quiz: [
            ['What is the default termination grace period?', '30 seconds.'],
            ['Why add a short preStop sleep?', 'To keep serving until kube-proxy and load balancers stop sending traffic to the pod.'],
          ],
          prereqs: ['Liveness, readiness and startup probes'],
        },
      ],
    },
    {
      title: 'Services and Networking',
      description: 'How traffic finds pods inside and outside the cluster.',
      topics: [
        {
          title: 'The Kubernetes network model and CNI',
          description: 'Every pod gets its own IP and can reach every other pod without NAT; CNI plugins (Calico, Cilium, Flannel, the AWS VPC CNI) implement this, and the choice decides NetworkPolicy support, IP address consumption and performance.',
          concepts: ['One IP per pod', 'Pod-to-pod traffic without NAT', 'CNI plugins compared', 'Pod CIDRs and IP exhaustion'],
          quiz: [
            ['What happens on a cluster with no CNI plugin installed?', 'Nodes report NotReady because the network plugin is not ready, so normal pods cannot start.'],
            ['Why can EKS clusters run out of pod IPs?', 'The VPC CNI gives pods real VPC addresses, limited by subnet size and per-instance network interface limits.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'Services: ClusterIP, NodePort and LoadBalancer',
          description: 'A Service gives a stable virtual IP and DNS name to a changing set of pods chosen by label, with EndpointSlices tracking ready pod IPs; ClusterIP is internal, NodePort opens a port (30000-32767) on every node, LoadBalancer provisions a cloud load balancer.',
          concepts: ['ClusterIP virtual IPs', 'port, targetPort and nodePort', 'NodePort and LoadBalancer types', 'EndpointSlices and ready addresses', 'ExternalName Services'],
          quiz: [
            ['What is the default NodePort range?', '30000-32767.'],
            ['What is targetPort?', 'The port on the pod that the Service forwards traffic to.'],
            ['Which Service type creates a cloud load balancer?', 'LoadBalancer.'],
          ],
          prereqs: ['The Kubernetes network model and CNI', 'Namespaces, labels and selectors'],
        },
        {
          title: 'Cluster DNS and service discovery',
          description: 'CoreDNS gives every Service a name (<service>.<namespace>.svc.cluster.local), search domains in each pod\'s resolv.conf allow the short name within a namespace, and headless Services (clusterIP: None) return pod IPs directly.',
          concepts: ['CoreDNS and Service records', 'Search domains and short names', 'Headless Services', 'ndots and DNS lookup latency'],
          quiz: [
            ['Full DNS name of Service api in namespace shop?', 'api.shop.svc.cluster.local.'],
            ['How does a pod reach a Service in another namespace?', 'Use <service>.<namespace>, or the full name.'],
            ['What does a headless Service return in DNS?', 'The IPs of its ready pods instead of one virtual IP.'],
          ],
          prereqs: ['Services: ClusterIP, NodePort and LoadBalancer'],
        },
        {
          title: 'Ingress and the Gateway API',
          description: 'An Ingress routes HTTP by host and path to Services and terminates TLS, but does nothing until an ingress controller is installed; the Gateway API (GatewayClass, Gateway, HTTPRoute) is the more expressive, role-oriented successor for new designs.',
          concepts: ['Ingress rules by host and path', 'Ingress controllers and IngressClass', 'TLS certificates with cert-manager', 'Gateway, GatewayClass and HTTPRoute'],
          quiz: [
            ['Why does a new Ingress never get an address?', 'No ingress controller is installed, or its IngressClass does not match.'],
            ['Which Gateway API object holds HTTP routing rules?', 'HTTPRoute.'],
            ['What automates Let\'s Encrypt certificates in a cluster?', 'cert-manager.'],
          ],
          prereqs: ['Services: ClusterIP, NodePort and LoadBalancer'],
        },
        {
          title: 'NetworkPolicies',
          description: 'By default every pod can reach every pod; once a NetworkPolicy selects a pod it is isolated for the listed directions and only allowed traffic (by podSelector, namespaceSelector and port) gets through. Enforcement needs a capable CNI, and egress rules must allow DNS.',
          concepts: ['Default-allow behaviour', 'Default-deny policies', 'Allowing by pod and namespace selectors', 'Allowing DNS egress', 'CNI enforcement requirements'],
          quiz: [
            ['Why did a NetworkPolicy have no effect?', 'The CNI plugin does not enforce NetworkPolicy (plain Flannel, for example).'],
            ['After an egress default-deny, why do all calls by name fail?', 'DNS traffic to CoreDNS on port 53 is blocked; add an egress rule for it.'],
          ],
          prereqs: ['The Kubernetes network model and CNI'],
        },
      ],
    },
    {
      title: 'Configuration and Storage',
      description: 'Injecting configuration and keeping data across pod restarts.',
      topics: [
        {
          title: 'ConfigMaps',
          description: 'ConfigMaps hold non-secret configuration as key-value pairs or files, consumed as env, envFrom or mounted volumes; mounted files update in place after a delay while env vars and subPath mounts need a pod restart, which catches many teams out.',
          concepts: ['Creating ConfigMaps from literals and files', 'Env vars versus mounted files', 'Update propagation and subPath', 'Restarting pods on config change'],
          quiz: [
            ['Do env vars from a ConfigMap update when it changes?', 'No, the pods must be restarted.'],
            ['Create a ConfigMap from a file.', 'kubectl create configmap app-config --from-file=app.properties.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'Secrets',
          description: 'Secrets are shaped like ConfigMaps but meant for credentials: values are only base64-encoded, so protection comes from RBAC, encryption at rest in etcd and keeping them out of Git, with External Secrets Operator or Sealed Secrets bringing them in safely.',
          concepts: ['Secret types and base64 encoding', 'Mounting secrets as env or files', 'Encryption at rest for etcd', 'External Secrets and Sealed Secrets', 'imagePullSecrets for private registries'],
          quiz: [
            ['Is the base64 in a Secret encryption?', 'No, it is only encoding; anyone with read access can decode it.'],
            ['Read one value from a Secret.', 'kubectl get secret <name> -o jsonpath=\'{.data.<key>}\' | base64 -d.'],
            ['Why not commit plain Secret manifests to Git?', 'Anyone with the repository can read the values; use Sealed Secrets or an external secret store.'],
          ],
          prereqs: ['ConfigMaps'],
        },
        {
          title: 'Volumes, PersistentVolumes and claims',
          description: 'emptyDir lives as long as the pod, hostPath ties a pod to one node and is a security risk, and durable storage is requested with a PVC that binds to a PV; access modes (ReadWriteOnce, ReadOnlyMany, ReadWriteMany, ReadWriteOncePod) limit how it mounts.',
          concepts: ['emptyDir and hostPath', 'PersistentVolumeClaims and binding', 'Volume access modes', 'Reclaim policies Delete and Retain'],
          quiz: [
            ['Can pods on two nodes share an EBS-backed ReadWriteOnce volume?', 'No, ReadWriteOnce allows mounting on one node at a time.'],
            ['What happens to an emptyDir when the pod is deleted?', 'Its data is deleted.'],
            ['Which reclaim policy keeps the disk after the PVC is deleted?', 'Retain.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'StorageClasses and dynamic provisioning',
          description: 'A StorageClass names a CSI driver and parameters (disk type, IOPS) so a PVC creates a disk on demand; WaitForFirstConsumer provisions it in the zone where the pod lands, and allowVolumeExpansion lets you grow a PVC by editing its size.',
          concepts: ['StorageClass and CSI provisioners', 'The default StorageClass', 'WaitForFirstConsumer binding', 'Expanding a PVC'],
          quiz: [
            ['Why use volumeBindingMode WaitForFirstConsumer?', 'So the volume is created in the zone where the pod is scheduled.'],
            ['Why is a PVC stuck in Pending?', 'No matching or default StorageClass, a missing CSI driver, or it is waiting for a pod to be scheduled.'],
          ],
          prereqs: ['Volumes, PersistentVolumes and claims'],
        },
      ],
    },
    {
      title: 'Resources, Scheduling and Autoscaling',
      description: 'How pods are placed on nodes, how much they get, and how the cluster grows and shrinks.',
      topics: [
        {
          title: 'Requests, limits and QoS classes',
          description: 'The scheduler places pods by their requests while limits cap usage: CPU above the limit is throttled, memory above it is OOM-killed. Requests and limits set the QoS class (Guaranteed, Burstable, BestEffort), which shapes eviction order under node pressure.',
          concepts: ['Requests for scheduling', 'CPU throttling versus memory OOM kills', 'Units: millicores and Mi', 'Guaranteed, Burstable and BestEffort', 'Node-pressure eviction order'],
          quiz: [
            ['What does 500m CPU mean?', 'Half a CPU core.'],
            ['What happens when a container exceeds its memory limit?', 'It is OOM-killed (exit code 137) and restarted per the restartPolicy.'],
            ['What makes a pod Guaranteed?', 'Every container has CPU and memory limits, with requests equal to those limits.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'ResourceQuotas and LimitRanges',
          description: 'A ResourceQuota caps total CPU, memory, storage and object counts per namespace, and a LimitRange sets default and maximum requests and limits per container; together they stop one team on a shared cluster from starving the rest.',
          concepts: ['Namespace quotas on compute and objects', 'Default requests via LimitRange', 'Quota errors at admission', 'Sizing quotas for teams'],
          quiz: [
            ['Why are pods rejected after a CPU quota is added?', 'Pods must then declare the quota-tracked requests and limits, or get defaults from a LimitRange.'],
            ['Which object sets default container limits in a namespace?', 'LimitRange.'],
          ],
          prereqs: ['Requests, limits and QoS classes'],
        },
        {
          title: 'Node selection, affinity and topology spread',
          description: 'nodeSelector and node affinity steer pods onto labelled nodes, pod anti-affinity keeps replicas apart, and topologySpreadConstraints spread them evenly across zones and nodes so that one failure does not take out a whole service.',
          concepts: ['nodeSelector and node labels', 'Required versus preferred affinity', 'Pod anti-affinity for replicas', 'Topology spread across zones'],
          quiz: [
            ['How do you keep replicas on different nodes?', 'Pod anti-affinity on kubernetes.io/hostname, or a topology spread constraint.'],
            ['What does preferredDuringSchedulingIgnoredDuringExecution mean?', 'The scheduler tries to honour it but will place the pod anyway; running pods are never moved.'],
          ],
          prereqs: ['Namespaces, labels and selectors'],
        },
        {
          title: 'Taints and tolerations',
          description: 'A taint on a node repels pods that do not tolerate it (NoSchedule, PreferNoSchedule, or NoExecute, which also evicts running pods); used for control-plane nodes, GPU pools and spot nodes, and combined with affinity to dedicate nodes to a workload.',
          concepts: ['Taint effects', 'Adding tolerations to pods', 'Dedicated node pools', 'Taints the system adds automatically'],
          quiz: [
            ['Does a toleration force a pod onto the tainted node?', 'No, it only allows it; use affinity to attract it there.'],
            ['Which taint effect evicts running pods?', 'NoExecute.'],
            ['Taint node gpu-1 so only GPU workloads run there.', 'kubectl taint nodes gpu-1 gpu=true:NoSchedule.'],
          ],
          prereqs: ['Node selection, affinity and topology spread'],
        },
        {
          title: 'Horizontal Pod Autoscaler',
          description: 'The HPA (autoscaling/v2) changes replica counts from metrics: CPU or memory utilisation relative to requests via metrics-server, or custom and external metrics through an adapter or KEDA; behavior settings stop scale-down flapping.',
          concepts: ['metrics-server and kubectl top', 'Utilisation relative to requests', 'Scale-up and scale-down behavior', 'Custom metrics and KEDA'],
          quiz: [
            ['Why does the HPA show <unknown> for CPU?', 'metrics-server is missing or the pods have no CPU requests.'],
            ['What does a 70% CPU target mean?', 'Average pod CPU usage of 70% of the pods\' CPU requests.'],
          ],
          prereqs: ['Requests, limits and QoS classes', 'Deployments and ReplicaSets'],
        },
        {
          title: 'Cluster autoscaling and right-sizing',
          description: 'When pods are Pending for lack of capacity, Cluster Autoscaler grows node groups and Karpenter provisions right-sized nodes directly; the Vertical Pod Autoscaler recommends requests, and right-sizing requests is the biggest lever on cluster cost.',
          concepts: ['Cluster Autoscaler and node groups', 'Karpenter node provisioning', 'Vertical Pod Autoscaler recommendations', 'Right-sizing requests for cost'],
          quiz: [
            ['What makes Cluster Autoscaler add a node?', 'Pods that cannot be scheduled because no node has enough free capacity.'],
            ['Why not run HPA and VPA on the same CPU metric?', 'They fight: VPA changes the requests that the HPA\'s utilisation is calculated from.'],
          ],
          prereqs: ['Horizontal Pod Autoscaler'],
        },
        {
          title: 'PodDisruptionBudgets and node drains',
          description: 'kubectl cordon marks a node unschedulable and drain evicts its pods for maintenance or upgrades; a PodDisruptionBudget (minAvailable or maxUnavailable) makes voluntary evictions wait so enough replicas stay up, while a too-strict PDB blocks drains.',
          concepts: ['cordon, drain and uncordon', 'minAvailable versus maxUnavailable', 'Voluntary versus involuntary disruptions', 'PDBs that block upgrades'],
          quiz: [
            ['Does a PDB protect against a node crash?', 'No, only against voluntary disruptions such as drains and evictions.'],
            ['Why does kubectl drain hang?', 'A PDB allows no more evictions, often because minAvailable equals the replica count.'],
            ['Drain a node that runs DaemonSet pods.', 'kubectl drain <node> --ignore-daemonsets.'],
          ],
          prereqs: ['Deployments and ReplicaSets'],
        },
      ],
    },
    {
      title: 'Troubleshooting',
      description: 'A systematic approach to the failures every Kubernetes engineer gets paged for.',
      topics: [
        {
          title: 'A troubleshooting workflow with kubectl',
          description: 'Go from wide to narrow: kubectl get pods -o wide for status and restarts, describe for events and last state, events sorted by time, logs with --previous and -c, then exec or kubectl debug; most incidents are solved by reading the Events section carefully.',
          concepts: ['get, describe and events', 'Logs from the previous container', 'Sorting events by time', 'Ephemeral debug containers with kubectl debug'],
          quiz: [
            ['Show logs from the container instance that crashed.', 'kubectl logs <pod> --previous.'],
            ['List events sorted by time.', 'kubectl get events --sort-by=.metadata.creationTimestamp.'],
            ['Debug a distroless pod that has no shell.', 'kubectl debug -it <pod> --image=busybox --target=<container>.'],
          ],
          prereqs: ['kubectl and kubeconfig', 'Pods and the pod lifecycle'],
        },
        {
          title: 'Pods stuck in Pending',
          description: 'Pending means the scheduler cannot place the pod, and describe shows FailedScheduling with the reason: usually insufficient CPU or memory for the requests, an unbound PVC, a taint without a toleration, or a nodeSelector or affinity no node satisfies.',
          concepts: ['Reading FailedScheduling events', 'Insufficient CPU or memory', 'Unbound PersistentVolumeClaims', 'Taint and affinity mismatches'],
          quiz: [
            ['"0/3 nodes are available: 3 Insufficient cpu." What now?', 'Lower the requests, free capacity, or add nodes (or let the autoscaler add them).'],
            ['A pod with a PVC is Pending. What do you check?', 'kubectl get pvc and describe it for provisioning errors or a missing StorageClass.'],
          ],
          prereqs: ['A troubleshooting workflow with kubectl', 'Taints and tolerations'],
        },
        {
          title: 'ImagePullBackOff and ErrImagePull',
          description: 'The kubelet cannot pull the image: a typo in the name or tag, a private registry without imagePullSecrets or node IAM permissions, registry rate limits, or a network block; describe shows the exact registry error and the back-off between retries.',
          concepts: ['Wrong image names and tags', 'Registry credentials on pods and ServiceAccounts', 'Node IAM permissions for cloud registries', 'Registry rate limits'],
          quiz: [
            ['What does ImagePullBackOff mean?', 'Pulls have failed and the kubelet is waiting with increasing back-off before retrying.'],
            ['How do pods pull from a private registry?', 'Create a docker-registry Secret and reference it in imagePullSecrets, on the pod or its ServiceAccount.'],
          ],
          prereqs: ['A troubleshooting workflow with kubectl'],
        },
        {
          title: 'CrashLoopBackOff',
          description: 'The container starts and exits repeatedly while the kubelet waits longer between restarts, up to five minutes; logs --previous and the last state\'s exit code usually show why: missing env or Secret, a bad command, a failing liveness probe or an OOM kill.',
          concepts: ['Reading the last terminated state', 'Logs from the crashed attempt', 'Missing config and secrets', 'Liveness probes causing restarts', 'Overriding the command to keep a pod alive'],
          quiz: [
            ['What is the maximum CrashLoopBackOff delay?', 'Five minutes.'],
            ['The app exits with code 0 and still CrashLoops. Why?', 'Deployments use restartPolicy Always, so any exit is restarted; the process must keep running.'],
            ['Where do you find the exit code of the last crash?', 'kubectl describe pod, under Last State: Terminated.'],
          ],
          prereqs: ['A troubleshooting workflow with kubectl', 'Liveness, readiness and startup probes'],
        },
        {
          title: 'OOMKilled and exit codes',
          description: 'Reason OOMKilled with exit code 137 means the container went over its memory limit (or the node ran out); compare kubectl top with the limit, look for leaks, size runtime heaps from the limit, and tell it apart from node-pressure eviction.',
          concepts: ['Exit codes 137, 143 and 1', 'Container limit versus node OOM', 'Comparing usage with kubectl top', 'Evicted pods versus OOMKilled containers'],
          quiz: [
            ['What does exit code 137 indicate?', 'SIGKILL (128 + 9), usually an OOM kill.'],
            ['Evicted versus OOMKilled?', 'Eviction is the kubelet removing a whole pod under node pressure; OOMKilled is one container killed for exceeding memory.'],
          ],
          prereqs: ['CrashLoopBackOff', 'Requests, limits and QoS classes'],
        },
        {
          title: 'Service unreachable and no endpoints',
          description: 'When a Service answers nothing, walk the chain: does the selector match pod labels, are the pods Ready, does targetPort match the container port, does DNS resolve from a test pod, does a NetworkPolicy block it; port-forward to the pod isolates the Service.',
          concepts: ['Checking EndpointSlices for a Service', 'Selector and label mismatches', 'targetPort and containerPort mismatches', 'Testing from a throwaway pod', 'Bypassing the Service with port-forward'],
          quiz: [
            ['How do you check that a Service has backends?', 'kubectl get endpointslices -l kubernetes.io/service-name=<svc>, or the Endpoints line in kubectl describe svc.'],
            ['Run a temporary pod to test DNS.', 'kubectl run tmp --rm -it --image=busybox --restart=Never -- nslookup <svc>.'],
          ],
          prereqs: ['A troubleshooting workflow with kubectl', 'Cluster DNS and service discovery'],
        },
        {
          title: 'Node NotReady and node problems',
          description: 'A NotReady node usually means the kubelet stopped reporting: check node conditions (MemoryPressure, DiskPressure, PIDPressure), journalctl -u kubelet, the runtime with crictl, disk space and certificates; pods on it are evicted after a timeout.',
          concepts: ['Node conditions and pressure', 'kubelet logs with journalctl', 'Container runtime health with crictl', 'Pod eviction from unreachable nodes'],
          quiz: [
            ['How long before pods are evicted from a NotReady node by default?', 'About 5 minutes, from the default 300-second tolerations for the not-ready and unreachable taints.'],
            ['Which command shows a node\'s conditions?', 'kubectl describe node <name>.'],
          ],
          prereqs: ['A troubleshooting workflow with kubectl'],
        },
      ],
    },
    {
      title: 'Security and Access Control',
      description: 'Who can do what in the cluster, and what pods are allowed to do.',
      topics: [
        {
          title: 'Authentication and cluster access',
          description: 'Kubernetes has no user objects: people authenticate with client certificates, OIDC tokens or cloud IAM (EKS access entries, GKE IAM), while pods use ServiceAccounts; admin credentials in kubeconfig should be short-lived and never shared.',
          concepts: ['Users versus ServiceAccounts', 'Client certificates and OIDC', 'Cloud IAM mapping on EKS and GKE', 'Short-lived credentials'],
          quiz: [
            ['Are users stored as Kubernetes objects?', 'No, identities come from certificates, tokens or an external identity provider.'],
            ['Which identity does a pod use to call the API?', 'Its ServiceAccount.'],
          ],
          prereqs: ['kubectl and kubeconfig'],
        },
        {
          title: 'RBAC: Roles, ClusterRoles and bindings',
          description: 'A Role grants verbs on resources in one namespace, a ClusterRole does so cluster-wide or as a reusable template, and RoleBindings or ClusterRoleBindings attach them to users, groups and ServiceAccounts; kubectl auth can-i --as verifies least privilege.',
          concepts: ['Verbs, resources and apiGroups', 'Role versus ClusterRole', 'RoleBinding versus ClusterRoleBinding', 'Checking access with auth can-i'],
          quiz: [
            ['Can a RoleBinding reference a ClusterRole?', 'Yes, granting that ClusterRole\'s permissions only within the binding\'s namespace.'],
            ['Check whether a ServiceAccount can list pods.', 'kubectl auth can-i list pods --as=system:serviceaccount:<ns>:<sa>.'],
          ],
          prereqs: ['Authentication and cluster access'],
        },
        {
          title: 'ServiceAccounts and workload identity',
          description: 'Pods get short-lived, audience-bound projected tokens for their ServiceAccount; turn off automounting where the API is not needed, and use IRSA or EKS Pod Identity, GKE Workload Identity or Azure workload identity to reach cloud APIs without static keys.',
          concepts: ['Projected ServiceAccount tokens', 'Disabling token automounting', 'IRSA and EKS Pod Identity', 'GKE and Azure workload identity'],
          quiz: [
            ['Why avoid putting AWS access keys in a Secret?', 'They are long-lived; workload identity gives pods short-lived credentials tied to the ServiceAccount.'],
            ['Stop a pod from mounting an API token.', 'Set automountServiceAccountToken: false on the pod or ServiceAccount.'],
          ],
          prereqs: ['RBAC: Roles, ClusterRoles and bindings'],
        },
        {
          title: 'securityContext and Pod Security Admission',
          description: 'securityContext sets runAsNonRoot, runAsUser, readOnlyRootFilesystem, allowPrivilegeEscalation: false and dropped capabilities; Pod Security Admission, which replaced PodSecurityPolicy (removed in 1.25), enforces the privileged, baseline or restricted standard per namespace.',
          concepts: ['Pod and container securityContext', 'Pod Security Standards levels', 'enforce, audit and warn modes', 'Namespace labels for Pod Security', 'Migrating from PodSecurityPolicy'],
          quiz: [
            ['What replaced PodSecurityPolicy?', 'Pod Security Admission, stable since 1.25, the release that removed PSP.'],
            ['Enforce the restricted standard on namespace prod.', 'kubectl label ns prod pod-security.kubernetes.io/enforce=restricted.'],
            ['Which three levels do the Pod Security Standards define?', 'privileged, baseline and restricted.'],
          ],
          prereqs: ['Pods and the pod lifecycle'],
        },
        {
          title: 'Admission control and policy engines',
          description: 'Admission controllers validate or mutate objects before they are stored; the built-in ValidatingAdmissionPolicy (CEL expressions) and engines such as Kyverno or OPA Gatekeeper enforce rules like required labels, trusted registries and no latest tags.',
          concepts: ['Validating and mutating admission', 'ValidatingAdmissionPolicy with CEL', 'Kyverno and OPA Gatekeeper', 'Common policies for production clusters'],
          quiz: [
            ['When does admission control run?', 'After authentication and authorisation, before the object is persisted to etcd.'],
            ['Give a common admission policy.', 'Reject images from untrusted registries or tagged latest.'],
          ],
          prereqs: ['securityContext and Pod Security Admission'],
        },
      ],
    },
    {
      title: 'Packaging and Cluster Operations',
      description: 'Templating manifests, extending the API, and keeping clusters upgraded and recoverable.',
      topics: [
        {
          title: 'Kustomize overlays',
          description: 'Kustomize (built into kubectl apply -k) layers environment overlays over a base without templating: patches, namePrefix, image tag overrides and configMapGenerator, whose hash suffix triggers a rollout whenever the config changes.',
          concepts: ['Bases and overlays', 'Strategic merge and JSON patches', 'Image overrides per environment', 'configMapGenerator hash suffixes'],
          quiz: [
            ['Apply a kustomization directory.', 'kubectl apply -k overlays/prod.'],
            ['Why does configMapGenerator add a hash suffix?', 'A config change produces a new name, which changes the pod template and triggers a rollout.'],
          ],
          prereqs: ['Deployments and ReplicaSets', 'ConfigMaps'],
        },
        {
          title: 'Helm charts and releases',
          description: 'Helm packages manifests as charts with templates and values.yaml; helm upgrade --install, rollback and template manage releases stored as Secrets in the namespace, and writing your own chart means helpers, sane defaults and helm lint. GitOps with Argo CD is in track-cicd.',
          concepts: ['Chart structure and values.yaml', 'install, upgrade --install and rollback', 'Rendering locally with helm template', 'Writing templates and _helpers.tpl', 'Release history and storage'],
          quiz: [
            ['Install or upgrade a release in one command.', 'helm upgrade --install <release> <chart> -f values-prod.yaml.'],
            ['See the rendered YAML without installing.', 'helm template <release> <chart>.'],
            ['Where does Helm store release state by default?', 'In Secrets in the release namespace.'],
          ],
          prereqs: ['Kustomize overlays'],
        },
        {
          title: 'Operators and Custom Resource Definitions',
          description: 'CRDs add new object types to the API, and an operator is a controller that reconciles them to automate running an application: cert-manager for certificates, the Prometheus operator, and database operators that handle backups and failover.',
          concepts: ['CustomResourceDefinitions and schemas', 'Custom controllers and reconciliation', 'Widely used operators', 'Risks of running many operators'],
          quiz: [
            ['What does a CRD add?', 'A new resource type served by the API server.'],
            ['What makes something an operator?', 'A controller that manages custom resources to automate operating an application.'],
          ],
          prereqs: ['Desired state and the reconciliation loop'],
        },
        {
          title: 'Cluster upgrades and version skew',
          description: 'Minor releases arrive about three times a year with roughly 14 months of patch support; upgrade the control plane one minor version at a time and then the nodes, within the version skew policy, after checking for removed APIs your manifests and charts still use.',
          concepts: ['Release cadence and support window', 'Control plane before nodes', 'Version skew policy', 'Finding deprecated APIs before upgrading'],
          quiz: [
            ['Can you upgrade a control plane from 1.29 straight to 1.31?', 'No, upgrade one minor version at a time.'],
            ['How far may kubelets lag behind the API server?', 'Up to three minor versions older, and never newer.'],
            ['What breaks most often in an upgrade?', 'Manifests or charts that use API versions which have been removed.'],
          ],
          prereqs: ['PodDisruptionBudgets and node drains'],
        },
        {
          title: 'Backup, restore and disaster recovery',
          description: 'Self-managed clusters back up etcd with etcdctl snapshot save; Velero backs up resources and persistent volumes on any cluster, and keeping every manifest in Git turns rebuilding a cluster into a redeploy rather than guesswork.',
          concepts: ['etcd snapshots with etcdctl', 'Velero for resources and volumes', 'Git as the source of truth', 'Testing restores regularly'],
          quiz: [
            ['Take an etcd snapshot.', 'etcdctl snapshot save backup.db, with --endpoints, --cacert, --cert and --key.'],
            ['Do you back up etcd yourself on EKS or GKE?', 'No, the provider manages etcd; back up resources and volumes with Velero, and keep manifests in Git.'],
          ],
          prereqs: ['Control plane components'],
        },
      ],
    },
    {
      title: 'Projects',
      style: 'project',
      description: 'Clusters and deployments you build, break and secure yourself.',
      topics: [
        {
          title: 'Project: deploy a three-tier app on kind',
          description: 'Run a frontend, an API and Postgres on a local kind cluster: Deployments with probes and resources, a StatefulSet with a PVC for Postgres, ConfigMaps and Secrets, Services, an Ingress or Gateway for HTTP, and an HPA proven under a load test.',
          concepts: ['Create the kind cluster with ingress ports', 'Deploy Postgres as a StatefulSet', 'Deploy the API and frontend with probes', 'Expose them through Ingress or Gateway', 'Autoscale under load with an HPA'],
          quiz: [
            ['Why run Postgres as a StatefulSet rather than a Deployment?', 'It needs a stable identity and its own persistent volume.'],
            ['How do you show the HPA working?', 'Generate load and watch kubectl get hpa -w scale the replicas.'],
          ],
          prereqs: ['StatefulSets', 'Ingress and the Gateway API', 'Horizontal Pod Autoscaler'],
        },
        {
          title: 'Project: CrashLoopBackOff troubleshooting lab',
          description: 'Write manifests that each fail differently (bad image tag, missing Secret key, wrong targetPort, liveness probe on the wrong port, memory limit too low, unsatisfiable nodeSelector, blocking PDB) and fix them using only kubectl output, recording the evidence for each.',
          concepts: ['Write the broken manifests', 'Diagnose each from kubectl output', 'Apply and verify the fix', 'Write a troubleshooting cheat sheet'],
          quiz: [
            ['Which command reveals a liveness probe on the wrong port?', 'kubectl describe pod, which shows "Liveness probe failed" events.'],
            ['How does a missing Secret key show up?', 'The pod is stuck in CreateContainerConfigError, and the events name the missing key.'],
          ],
          prereqs: ['CrashLoopBackOff', 'Service unreachable and no endpoints'],
        },
        {
          title: 'Project: Helm chart with GitOps delivery',
          description: 'Package your API as a Helm chart with values per environment, lint and render it in CI, and let Argo CD sync dev and prod namespaces from Git, demonstrating a rollout and a rollback purely through Git commits.',
          concepts: ['Create the chart and values files', 'Lint and render in CI', 'Install Argo CD and define Applications', 'Promote and roll back through Git'],
          quiz: [
            ['How is a rollback done with GitOps?', 'Revert the commit; the GitOps controller syncs the cluster back to it.'],
            ['Why render the chart in CI?', 'To catch template and schema errors before they reach the cluster.'],
          ],
          prereqs: ['Helm charts and releases'],
        },
        {
          title: 'Project: secure multi-tenant namespaces',
          description: 'Set up namespaces for two teams with RBAC limited to their own namespace, ResourceQuotas and LimitRanges, default-deny NetworkPolicies with explicit allows, and the restricted Pod Security standard, then prove the isolation with auth can-i and traffic tests.',
          concepts: ['Namespaces and team RBAC', 'Quotas and default limits per team', 'Default-deny network policies with allows', 'Restricted Pod Security enforcement', 'Proving isolation with tests'],
          quiz: [
            ['Prove team A cannot read team B\'s Secrets.', 'kubectl auth can-i get secrets -n team-b --as=<team-a user> returns no.'],
            ['How do you test that default-deny works?', 'From a pod in another namespace, confirm a request to the protected Service times out.'],
          ],
          prereqs: ['RBAC: Roles, ClusterRoles and bindings', 'NetworkPolicies', 'securityContext and Pod Security Admission', 'ResourceQuotas and LimitRanges'],
        },
      ],
    },
    {
      title: 'Interview Preparation',
      style: 'reading',
      description: 'The Kubernetes questions asked in DevOps, SRE, platform and backend interviews, grouped by theme.',
      topics: [
        {
          title: 'Architecture interview questions',
          description: 'What each control plane component does, what happens between kubectl apply and a running pod, why etcd needs quorum, pods versus containers, Deployments versus StatefulSets, and why Kubernetes dropped dockershim.',
          concepts: ['Tracing kubectl apply to a running pod', 'Control plane role questions', 'Workload type comparisons', 'Runtime and CRI questions'],
          quiz: [
            ['What happens after kubectl apply of a Deployment?', 'The API server validates and stores it in etcd, controllers create a ReplicaSet and pods, the scheduler binds pods to nodes and kubelets start the containers.'],
            ['Deployment versus StatefulSet?', 'Deployments run interchangeable pods; StatefulSets give each pod a stable name and its own storage.'],
          ],
        },
        {
          title: 'Networking and configuration interview questions',
          description: 'Service types and when to use each, how kube-proxy routes to pods, Ingress versus a LoadBalancer per Service, how cluster DNS works, ConfigMap versus Secret, updating config without downtime, and what a NetworkPolicy can and cannot do.',
          concepts: ['Service type questions', 'Ingress and load balancer questions', 'Config and secret questions', 'Network isolation questions'],
          quiz: [
            ['Why use an Ingress instead of a LoadBalancer per Service?', 'One load balancer routes many hosts and paths, which costs less and centralises TLS.'],
            ['ConfigMap versus Secret?', 'Same shape, but Secrets are meant for sensitive data and can be locked down with RBAC and encrypted at rest.'],
          ],
        },
        {
          title: 'Troubleshooting and production scenario questions',
          description: 'The scenario round: a pod in CrashLoopBackOff, Pending or ImagePullBackOff, a Service returning 503, a bad deploy that must be rolled back, a NotReady node, or a cluster that costs too much. Answer as an ordered sequence of kubectl checks.',
          concepts: ['Pod status scenario answers', 'Rollback under pressure', 'Node failure scenarios', 'Capacity and cost scenarios'],
          quiz: [
            ['A pod is in CrashLoopBackOff. Your first two commands?', 'kubectl describe pod <pod> and kubectl logs <pod> --previous.'],
            ['How do you get zero-downtime deploys?', 'Rolling updates gated by readiness probes, several replicas, a PDB, and graceful shutdown with a preStop delay.'],
          ],
        },
        {
          title: 'CKA and CKAD style hands-on tasks',
          description: 'Performance-based tasks under time pressure, as in the CNCF CKA and CKAD exams and many practical rounds: generate manifests imperatively, fix a broken pod, create RBAC, add a NetworkPolicy, back up etcd and drain a node, using kubectl explain and the docs efficiently.',
          concepts: ['Imperative commands for speed', 'Editing live objects safely', 'Time management in practical exams', 'Navigating the official docs quickly'],
          quiz: [
            ['Fastest way to get a pod manifest?', 'kubectl run <name> --image=<image> --dry-run=client -o yaml > pod.yaml.'],
            ['Expose a Deployment on port 80, targeting container port 8080.', 'kubectl expose deployment <name> --port=80 --target-port=8080.'],
          ],
        },
      ],
    },
  ],
})
