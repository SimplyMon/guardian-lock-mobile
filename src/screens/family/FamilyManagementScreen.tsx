import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  StatusBar,
  Modal,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { database, auth } from "../../utils/firebaseConfig";
import { ref, onValue, update, remove } from "firebase/database";
import FamilyStyle from "@/src/utils/style/FamilyManagementScreenComponents";
import ModalStyle from "@/src/utils/style/ModalScreen";

// Define a type for family members
interface Member {
  userId: string;
  name: string;
  role: string;
  isBlocked: boolean;
  status: string;
  email: string;
  phone_number: string;
  registration_date: string;
}

const FamilyManagementScreen = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [pendingMembers, setPendingMembers] = useState<Member[]>([]);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [userRole, setUserRole] = useState<string | null>(null);
  const [userStatus, setUserStatus] = useState<string | null>(null);
  const [userIsBlocked, setUserIsBlocked] = useState<boolean | null>(null);
  const currentUserId = auth.currentUser?.uid;

  useEffect(() => {
    if (!currentUserId) return;

    // Fetch the current user's role, status, and blocked status
    const userRef = ref(database, `users/${currentUserId}`);
    onValue(userRef, (snapshot) => {
      const data = snapshot.val();
      setUserRole(data?.role || null);
      setUserStatus(data?.status || null);
      setUserIsBlocked(data?.isBlocked || false);
    });

    // Fetch family members only if the role is "admin"
    if (userRole === "admin") {
      const membersRef = ref(database, "users/");
      onValue(membersRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const formattedMembers = Object.keys(data).map((key) => ({
            userId: key,
            ...data[key],
          })) as Member[];

          // Separate pending users
          const pending = formattedMembers.filter(
            (member) => member.status === "pending"
          );
          const approved = formattedMembers.filter(
            (member) => member.status !== "pending"
          );

          setMembers(approved);
          setPendingMembers(pending);
        }
      });
    }
  }, [currentUserId, userRole]);

  const toggleBlock = (userId: string, isBlocked: boolean) => {
    update(ref(database, `users/${userId}`), {
      isBlocked: !isBlocked,
    });
  };

  const approveMember = (userId: string) => {
    update(ref(database, `users/${userId}`), {
      status: "approved",
    })
      .then(() => Alert.alert("Success", "Member has been approved!"))
      .catch((error) => Alert.alert("Error", error.message));
  };

  const rejectMember = (userId: string) => {
    update(ref(database, `users/${userId}`), {
      status: "rejected",
    })
      .then(() => Alert.alert("Success", "Member has been rejected!"))
      .catch((error) => Alert.alert("Error", error.message));
  };

  const deleteMember = (userId: string) => {
    // Show confirmation before deleting
    Alert.alert(
      "Delete Member",
      "Are you sure you want to delete this member? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          onPress: async () => {
            try {
              // Remove member from Firebase database
              await remove(ref(database, `users/${userId}`));
              Alert.alert("Success", "Member has been deleted.");
            } catch (error) {
              Alert.alert("Error", "Failed to delete member.");
              console.error("Error deleting member: ", error);
            }
          },
        },
      ]
    );
  };

  // New function to handle role change
  const changeRole = (userId: string, newRole: string) => {
    update(ref(database, `users/${userId}`), {
      role: newRole,
    })
      .then(() => Alert.alert("Success", "Member role has been updated!"))
      .catch((error) => Alert.alert("Error", error.message));
  };

  const renderMemberCard = () => {
    if (!selectedMember) return null;
    return (
      <Modal
        transparent={true}
        animationType="slide"
        visible={selectedMember !== null}
        onRequestClose={() => setSelectedMember(null)}
      >
        <View style={ModalStyle.modalContainer}>
          <View style={ModalStyle.card}>
            <Text style={ModalStyle.cardTitle}>Member Details</Text>
            <Text style={ModalStyle.cardText}>Name: {selectedMember.name}</Text>
            <Text style={ModalStyle.cardText}>
              Email: {selectedMember.email}
            </Text>
            <Text style={ModalStyle.cardText}>
              Phone: {selectedMember.phone_number}
            </Text>
            <Text style={ModalStyle.cardText}>Role: {selectedMember.role}</Text>
            <Text style={ModalStyle.cardText}>
              Status: {selectedMember.status}
            </Text>
            <Text style={ModalStyle.cardText}>
              Registration Date: {selectedMember.registration_date}
            </Text>

            {/* Role Selection */}
            <Text style={ModalStyle.cardText}>Edit Role:</Text>
            <Picker
              selectedValue={selectedMember.role}
              style={ModalStyle.picker}
              onValueChange={(itemValue) =>
                changeRole(selectedMember.userId, itemValue)
              }
            >
              <Picker.Item label="Member" value="member" />
              <Picker.Item label="Guest" value="guest" />
              <Picker.Item label="Admin" value="admin" />
            </Picker>

            <TouchableOpacity
              style={ModalStyle.closeButton}
              onPress={() => setSelectedMember(null)}
            >
              <Text style={ModalStyle.closeButtonText}>X</Text>
            </TouchableOpacity>

            {/* Delete button added */}
            {selectedMember.userId !== currentUserId && (
              <TouchableOpacity
                style={ModalStyle.deleteButton}
                onPress={() => deleteMember(selectedMember.userId)}
              >
                <Text style={ModalStyle.deleteButtonText}>Delete Member</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    );
  };

  const renderPendingMemberCard = () => {
    if (!selectedMember) return null;

    return (
      <Modal
        transparent={true}
        animationType="slide"
        visible={selectedMember !== null}
        onRequestClose={() => setSelectedMember(null)}
      >
        <View style={ModalStyle.modalContainer}>
          <View style={ModalStyle.card}>
            <Text style={ModalStyle.cardTitle}>Pending Member Details</Text>
            <Text style={ModalStyle.cardText}>Name: {selectedMember.name}</Text>
            <Text style={ModalStyle.cardText}>
              Email: {selectedMember.email}
            </Text>
            <Text style={ModalStyle.cardText}>
              Phone: {selectedMember.phone_number}
            </Text>
            <Text style={ModalStyle.cardText}>Role: {selectedMember.role}</Text>
            <Text style={ModalStyle.cardText}>
              Status: {selectedMember.status}
            </Text>
            <Text style={ModalStyle.cardText}>
              Registration Date: {selectedMember.registration_date}
            </Text>

            {/* Role Selection */}
            <Text style={ModalStyle.cardText}>Edit Role:</Text>
            <Picker
              selectedValue={selectedMember.role}
              style={ModalStyle.picker}
              onValueChange={(itemValue) =>
                changeRole(selectedMember.userId, itemValue)
              }
            >
              <Picker.Item label="Member" value="member" />
              <Picker.Item label="Guest" value="guest" />
              <Picker.Item label="Admin" value="admin" />
            </Picker>

            <TouchableOpacity
              style={ModalStyle.closeButton}
              onPress={() => setSelectedMember(null)}
            >
              <Text style={ModalStyle.closeButtonText}>X</Text>
            </TouchableOpacity>

            {/* Delete Button */}
            <TouchableOpacity
              style={ModalStyle.deleteButton}
              onPress={() => deleteMember(selectedMember.userId)}
            >
              <Text style={ModalStyle.deleteButtonText}>Delete Member</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    );
  };

  if (userStatus === "pending") {
    return (
      <View style={FamilyStyle.container}>
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <Text style={FamilyStyle.accessDeniedText}>
          Your account is pending approval. Please wait for approval from the
          head of the family.
        </Text>
      </View>
    );
  }

  if (userIsBlocked) {
    return (
      <View style={FamilyStyle.container}>
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <Text style={FamilyStyle.accessDeniedText}>
          Your account is blocked. Please contact the head of the family for
          assistance.
        </Text>
      </View>
    );
  }

  if (userRole !== "admin") {
    return (
      <View style={FamilyStyle.container}>
        <StatusBar barStyle="light-content" backgroundColor="#121212" />
        <Text style={FamilyStyle.accessDeniedText}>
          Access Denied: Only the head of the family or admin can manage family
          members.
        </Text>
      </View>
    );
  }

  return (
    <View style={FamilyStyle.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <Text style={FamilyStyle.title}>Approved Family Members</Text>
      <FlatList
        data={members}
        keyExtractor={(item) => item.userId}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={FamilyStyle.memberItem}
            onPress={() => setSelectedMember(item)}
          >
            <Text style={FamilyStyle.memberText}>
              {item.name} ({item.role})
            </Text>
            {item.userId !== currentUserId && (
              <TouchableOpacity
                style={FamilyStyle.blockButton}
                onPress={() => toggleBlock(item.userId, item.isBlocked)}
              >
                <Text style={{ color: item.isBlocked ? "white" : "white" }}>
                  {item.isBlocked ? "Unblock" : "Block"}
                </Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )}
      />

      {pendingMembers.length > 0 && (
        <>
          <Text style={FamilyStyle.title}>Pending Members</Text>
          <FlatList
            data={pendingMembers}
            keyExtractor={(item) => item.userId}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={FamilyStyle.memberItem}
                onPress={() => setSelectedMember(item)}
              >
                <Text style={FamilyStyle.memberText}>
                  {item.name} ({item.role})
                </Text>
                <View style={FamilyStyle.pendingActions}>
                  <TouchableOpacity
                    style={[
                      FamilyStyle.actionButton,
                      FamilyStyle.approveButton,
                    ]}
                    onPress={() => approveMember(item.userId)}
                  >
                    <Text style={FamilyStyle.actionText}>Approve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[FamilyStyle.actionButton, FamilyStyle.rejectButton]}
                    onPress={() => rejectMember(item.userId)}
                  >
                    <Text style={FamilyStyle.actionText}>Reject</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            )}
          />
        </>
      )}

      {renderMemberCard()}
    </View>
  );
};

export default FamilyManagementScreen;
